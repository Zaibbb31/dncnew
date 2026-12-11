"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  ArrowDown01Icon,
  ArrowUp01Icon,
  Call02Icon,
  Cancel01Icon,
  Copy01Icon,
  Delete02Icon,
  Download01Icon,
  Mail01Icon,
  Message01Icon,
  RefreshIcon,
  Search01Icon,
  Tick02Icon,
  ViewIcon,
} from "@hugeicons/core-free-icons";
import { db } from "../../lib/firebase";
import { useAdminDialog } from "../AdminDialog";

type LeadStatus =
  | "New"
  | "Contacted"
  | "Follow-up"
  | "Converted"
  | "Not Interested";

interface FollowUpEntry {
  id: string;
  type: "Follow-up";
  text: string;
  createdAt: string;
}

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  countryCode: string;
  topics: string[];
  notes: string;
  source: "contact-page" | "navbar-modal";
  status: LeadStatus;
  createdAtMs: number;
  createdAtLabel: string;
  history: FollowUpEntry[];
}

const STATUSES: LeadStatus[] = [
  "New",
  "Contacted",
  "Follow-up",
  "Converted",
  "Not Interested",
];

const TOPIC_OPTIONS = [
  "New website",
  "Relaunch",
  "Better Google ranking",
  "Found by AI",
  "Something else",
  "Quick Chat",
];

const PAGE_SIZE = 10;

function getStatusClasses(status: LeadStatus): string {
  switch (status) {
    case "New":
      return "border-[#DC4A20]/30 bg-[#DC4A20]/10 text-[#DC4A20]";
    case "Contacted":
      return "border-[#263BBF]/30 bg-[#263BBF]/10 text-[#263BBF]";
    case "Follow-up":
      return "border-amber-300 bg-amber-50 text-amber-800";
    case "Converted":
      return "border-[#143728]/30 bg-[#143728]/10 text-[#143728]";
    case "Not Interested":
      return "border-slate-300 bg-slate-100 text-slate-600";
  }
}

export default function AdminLeadsPage() {
  const { confirm, notify } = useAdminDialog();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // Filters & sorting
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState<"all" | "today" | "7d" | "30d">(
    "all"
  );
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [topicFilter, setTopicFilter] = useState<string>("all");
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [sortDir, setSortDir] = useState<"desc" | "asc">("desc");
  const [page, setPage] = useState(1);

  // UI interactions
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [followUpLead, setFollowUpLead] = useState<Lead | null>(null);
  const [followUpText, setFollowUpText] = useState("");
  const [savingNote, setSavingNote] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchLeads = useCallback(
    async (isRefresh = false) => {
      try {
        if (isRefresh) setRefreshing(true);
        else setLoading(true);
        setError("");

        const q = query(
          collection(db, "contacts"),
          orderBy("createdAt", sortDir)
        );
        const snap = await getDocs(q);
        const mapped: Lead[] = snap.docs.map((docSnap) => {
          const d = docSnap.data();
          const dateObj: Date | null = d.createdAt?.toDate
            ? d.createdAt.toDate()
            : typeof d.createdAt === "string"
              ? new Date(d.createdAt)
              : null;

          const createdAtMs = dateObj && !Number.isNaN(dateObj.getTime())
            ? dateObj.getTime()
            : 0;

          const createdAtLabel =
            dateObj && !Number.isNaN(dateObj.getTime())
              ? dateObj.toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
              : "—";

          const topics: string[] = Array.isArray(d.topics)
            ? d.topics.map(String)
            : d.service
              ? [String(d.service)]
              : ["General"];

          return {
            id: docSnap.id,
            name: String(d.name ?? "Unnamed"),
            email: String(d.email ?? ""),
            phone: String(d.phone ?? ""),
            countryCode: String(d.countryCode ?? d.code ?? "+91"),
            topics,
            notes: String(d.notes ?? d.projectDetails ?? ""),
            source:
              d.source === "navbar-modal" ? "navbar-modal" : "contact-page",
            status: STATUSES.includes(d.status) ? d.status : "New",
            createdAtMs,
            createdAtLabel,
            history: Array.isArray(d.history) ? d.history : [],
          };
        });

        setLeads(mapped);
      } catch (err) {
        console.error("Failed to fetch leads:", err);
        setError(
          "Could not load leads from Firestore. Check your Firestore rules and authentication."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [sortDir]
  );

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const filteredLeads = useMemo(() => {
    const now = Date.now();
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const qText = search.trim().toLowerCase();

    return leads.filter((lead) => {
      if (statusFilter !== "all" && lead.status !== statusFilter) return false;
      if (sourceFilter !== "all" && lead.source !== sourceFilter) return false;
      if (
        topicFilter !== "all" &&
        !lead.topics.some(
          (t) => t.toLowerCase() === topicFilter.toLowerCase()
        )
      ) {
        return false;
      }

      if (dateFilter !== "all" && lead.createdAtMs > 0) {
        if (dateFilter === "today" && lead.createdAtMs < startOfToday.getTime())
          return false;
        if (dateFilter === "7d" && now - lead.createdAtMs > 7 * 86400 * 1000)
          return false;
        if (dateFilter === "30d" && now - lead.createdAtMs > 30 * 86400 * 1000)
          return false;
      }

      if (qText) {
        const hay = [
          lead.name,
          lead.email,
          lead.phone,
          lead.notes,
          lead.topics.join(" "),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(qText)) return false;
      }

      return true;
    });
  }, [leads, search, dateFilter, statusFilter, topicFilter, sourceFilter]);

  useEffect(() => {
    setPage(1);
  }, [search, dateFilter, statusFilter, topicFilter, sourceFilter, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredLeads.length / PAGE_SIZE));
  const paginatedLeads = filteredLeads.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const stats = useMemo(() => {
    return {
      total: leads.length,
      newCount: leads.filter((l) => l.status === "New").length,
      followUpCount: leads.filter((l) => l.status === "Follow-up").length,
      convertedCount: leads.filter((l) => l.status === "Converted").length,
    };
  }, [leads]);

  const hasActiveFilters =
    Boolean(search.trim()) ||
    dateFilter !== "all" ||
    statusFilter !== "all" ||
    topicFilter !== "all" ||
    sourceFilter !== "all";

  const clearAllFilters = () => {
    setSearch("");
    setDateFilter("all");
    setStatusFilter("all");
    setTopicFilter("all");
    setSourceFilter("all");
  };

  const handleStatusChange = async (leadId: string, newStatus: LeadStatus) => {
    setUpdatingId(leadId);
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l))
    );
    setSelectedLead((prev) =>
      prev && prev.id === leadId ? { ...prev, status: newStatus } : prev
    );

    try {
      await updateDoc(doc(db, "contacts", leadId), { status: newStatus });
    } catch (err) {
      console.error("Status update failed:", err);
      fetchLeads(true);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleAddFollowUp = async () => {
    if (!followUpLead || !followUpText.trim() || savingNote) return;
    setSavingNote(true);
    const entry: FollowUpEntry = {
      id:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}`,
      type: "Follow-up",
      text: followUpText.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      await updateDoc(doc(db, "contacts", followUpLead.id), {
        history: arrayUnion(entry),
      });
      setLeads((prev) =>
        prev.map((l) =>
          l.id === followUpLead.id
            ? { ...l, history: [...l.history, entry] }
            : l
        )
      );
      setSelectedLead((prev) =>
        prev && prev.id === followUpLead.id
          ? { ...prev, history: [...prev.history, entry] }
          : prev
      );
      setFollowUpText("");
      setFollowUpLead(null);
    } catch (err) {
      console.error("Failed to save follow-up note:", err);
      await notify({
        title: "Save Failed",
        message: "Could not save follow-up note. Please try again.",
        tone: "error",
      });
    } finally {
      setSavingNote(false);
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    const ok = await confirm({
      title: "Delete Lead",
      message: "Are you sure you want to permanently delete this lead? This action cannot be undone.",
      confirmLabel: "Delete Lead",
      destructive: true,
    });
    if (!ok) return;
    try {
      await deleteDoc(doc(db, "contacts", leadId));
      setLeads((prev) => prev.filter((l) => l.id !== leadId));
      if (selectedLead?.id === leadId) setSelectedLead(null);
    } catch (err) {
      console.error("Failed to delete lead:", err);
      await notify({
        title: "Delete Failed",
        message: "Could not delete this lead. Check Firestore permissions.",
        tone: "error",
      });
    }
  };

  const handleCopyPhone = (lead: Lead) => {
    const full = `${lead.countryCode} ${lead.phone}`.trim();
    navigator.clipboard?.writeText(full);
    setCopiedId(lead.id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  const handleExportCsv = () => {
    const headers = [
      "Date",
      "Name",
      "Email",
      "Phone",
      "Topics",
      "Source",
      "Status",
      "Notes",
    ];
    const escapeCsv = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const rows = filteredLeads.map((l) =>
      [
        l.createdAtLabel,
        l.name,
        l.email,
        l.phone ? `${l.countryCode} ${l.phone}` : "",
        l.topics.join("; "),
        l.source === "navbar-modal" ? "Navbar Modal" : "Contact Page",
        l.status,
        l.notes,
      ]
        .map(escapeCsv)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `dnc-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const buildWhatsAppUrl = (lead: Lead) => {
    const digits = `${lead.countryCode}${lead.phone}`.replace(/\D/g, "");
    const msg = encodeURIComponent(
      `Hi ${lead.name}, thanks for reaching out to DesignnCode Studio regarding ${lead.topics.join(", ")}.`
    );
    return `https://wa.me/${digits}?text=${msg}`;
  };

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#DC4A20] uppercase">
            Studio CRM · Inquiries
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-slate-950 uppercase sm:text-3xl">
            Leads &amp; Contact Inbox
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredLeads.length === 0}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold tracking-[0.06em] text-slate-700 uppercase transition hover:border-slate-950 hover:text-slate-950 disabled:opacity-40"
          >
            <HugeiconsIcon icon={Download01Icon} size={14} strokeWidth={2} />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={() => fetchLeads(true)}
            disabled={refreshing}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#141619] px-3.5 py-2 text-xs font-semibold tracking-[0.06em] text-white uppercase transition hover:bg-[#DC4A20] disabled:opacity-50"
          >
            <HugeiconsIcon
              icon={RefreshIcon}
              size={14}
              strokeWidth={2}
              className={refreshing ? "animate-spin" : ""}
            />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* KPI Metric Strip */}
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
          <p className="text-[10px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
            Total Leads
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
            {stats.total}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
          <p className="text-[10px] font-semibold tracking-[0.12em] text-[#DC4A20] uppercase">
            New Inquiries
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-[#DC4A20]">
            {stats.newCount}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
          <p className="text-[10px] font-semibold tracking-[0.12em] text-amber-700 uppercase">
            Follow-up
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-amber-700">
            {stats.followUpCount}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
          <p className="text-[10px] font-semibold tracking-[0.12em] text-[#143728] uppercase">
            Converted
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-[#143728]">
            {stats.convertedCount}
          </p>
        </div>
      </div>

      {/* Filters & Search Bar */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-4">
            <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400">
              <HugeiconsIcon icon={Search01Icon} size={15} strokeWidth={2} />
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, phone, notes..."
              className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] py-2.5 pr-3 pl-9 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#DC4A20] focus:bg-white focus:outline-none"
            />
          </div>

          <select
            aria-label="Filter by date"
            value={dateFilter}
            onChange={(e) =>
              setDateFilter(e.target.value as "all" | "today" | "7d" | "30d")
            }
            className="rounded-lg border border-slate-200 bg-[#F9F8F6] px-3 py-2.5 text-xs font-medium text-slate-800 focus:border-[#DC4A20] focus:outline-none md:col-span-2"
          >
            <option value="all">All Dates</option>
            <option value="today">Today</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-[#F9F8F6] px-3 py-2.5 text-xs font-medium text-slate-800 focus:border-[#DC4A20] focus:outline-none md:col-span-2"
          >
            <option value="all">All Statuses</option>
            {STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by topic"
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-[#F9F8F6] px-3 py-2.5 text-xs font-medium text-slate-800 focus:border-[#DC4A20] focus:outline-none md:col-span-2"
          >
            <option value="all">All Topics</option>
            {TOPIC_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <div className="flex gap-2 md:col-span-2">
            <select
              aria-label="Filter by source"
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-2.5 py-2.5 text-xs font-medium text-slate-800 focus:border-[#DC4A20] focus:outline-none"
            >
              <option value="all">All Sources</option>
              <option value="contact-page">Contact Page</option>
              <option value="navbar-modal">Navbar Modal</option>
            </select>
            <button
              type="button"
              onClick={() =>
                setSortDir((prev) => (prev === "desc" ? "asc" : "desc"))
              }
              title={`Sort ${sortDir === "desc" ? "Oldest first" : "Newest first"}`}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-[#F9F8F6] px-2.5 text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
            >
              <HugeiconsIcon
                icon={sortDir === "desc" ? ArrowDown01Icon : ArrowUp01Icon}
                size={15}
                strokeWidth={2}
              />
            </button>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-dashed border-slate-200 pt-3">
            <span className="text-[11px] font-medium text-slate-500">
              Showing {filteredLeads.length} of {leads.length}
            </span>
            <button
              type="button"
              onClick={clearAllFilters}
              className="cursor-pointer rounded-md bg-[#DC4A20]/10 px-2.5 py-1 text-[11px] font-semibold text-[#DC4A20] transition hover:bg-[#DC4A20] hover:text-white"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Leads Table / Cards */}
      {loading ? (
        <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white py-16">
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-slate-200 border-t-[#DC4A20]" />
        </div>
      ) : paginatedLeads.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <p className="font-caveat text-2xl text-[#DC4A20]">quiet inbox</p>
          <p className="mt-1 text-sm font-medium text-slate-700">
            No leads match your current filters.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            New submissions from /contact and the Navbar &quot;Let&apos;s Talk&quot;
            modal will appear here automatically.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)] lg:block">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-[#F9F8F6] text-[10px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                  <tr>
                    <th className="px-4 py-3.5">Date</th>
                    <th className="px-4 py-3.5">Lead</th>
                    <th className="px-4 py-3.5">Contact</th>
                    <th className="px-4 py-3.5">Topic</th>
                    <th className="px-4 py-3.5">Notes</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paginatedLeads.map((lead) => (
                    <tr
                      key={lead.id}
                      className="transition hover:bg-[#F9F8F6]/70"
                    >
                      <td className="whitespace-nowrap px-4 py-3.5 text-xs font-medium text-slate-500">
                        {lead.createdAtLabel}
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-slate-950">
                          {lead.name}
                        </p>
                        <span className="mt-0.5 inline-flex rounded bg-[#F3F1EC] px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.06em] text-slate-600 uppercase">
                          {lead.source === "navbar-modal"
                            ? "Navbar Modal"
                            : "Contact Page"}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <a
                          href={`mailto:${lead.email}`}
                          className="block text-xs font-medium text-[#263BBF] hover:underline"
                        >
                          {lead.email}
                        </a>
                        {lead.phone ? (
                          <button
                            type="button"
                            onClick={() => handleCopyPhone(lead)}
                            className="mt-1 inline-flex cursor-pointer items-center gap-1 text-xs text-slate-600 hover:text-slate-950"
                            title="Copy phone number"
                          >
                            <span>
                              {lead.countryCode} {lead.phone}
                            </span>
                            <HugeiconsIcon
                              icon={copiedId === lead.id ? Tick02Icon : Copy01Icon}
                              size={12}
                              className={
                                copiedId === lead.id
                                  ? "text-[#143728]"
                                  : "text-slate-400"
                              }
                            />
                          </button>
                        ) : (
                          <span className="mt-0.5 block text-[11px] text-slate-400">
                            No phone
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex flex-wrap gap-1">
                          {lead.topics.map((t) => (
                            <span
                              key={t}
                              className="inline-flex rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="max-w-[240px] px-4 py-3.5">
                        <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">
                          {lead.notes || "—"}
                        </p>
                        {lead.history.length > 0 && (
                          <span className="mt-1 inline-block text-[10px] font-semibold text-[#DC4A20]">
                            {lead.history.length} follow-up note
                            {lead.history.length > 1 ? "s" : ""}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        <select
                          aria-label={`Status for ${lead.name}`}
                          value={lead.status}
                          disabled={updatingId === lead.id}
                          onChange={(e) =>
                            handleStatusChange(
                              lead.id,
                              e.target.value as LeadStatus
                            )
                          }
                          className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold focus:outline-none ${getStatusClasses(
                            lead.status
                          )}`}
                        >
                          {STATUSES.map((st) => (
                            <option
                              key={st}
                              value={st}
                              className="bg-white text-slate-900"
                            >
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {lead.phone && (
                            <a
                              href={buildWhatsAppUrl(lead)}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="WhatsApp lead"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#143728] transition hover:border-[#143728] hover:bg-[#143728] hover:text-white"
                            >
                              <HugeiconsIcon
                                icon={Message01Icon}
                                size={14}
                                strokeWidth={2}
                              />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => setSelectedLead(lead)}
                            title="View lead details"
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:border-slate-950 hover:bg-slate-950 hover:text-white"
                          >
                            <HugeiconsIcon
                              icon={ViewIcon}
                              size={14}
                              strokeWidth={2}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setFollowUpLead(lead);
                              setFollowUpText("");
                            }}
                            title="Add follow-up note"
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-[#DC4A20] transition hover:border-[#DC4A20] hover:bg-[#DC4A20] hover:text-white"
                          >
                            <HugeiconsIcon
                              icon={Add01Icon}
                              size={14}
                              strokeWidth={2}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteLead(lead.id)}
                            title="Delete lead"
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-red-600 transition hover:border-red-600 hover:bg-red-600 hover:text-white"
                          >
                            <HugeiconsIcon
                              icon={Delete02Icon}
                              size={14}
                              strokeWidth={2}
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Cards */}
          <div className="space-y-3 lg:hidden">
            {paginatedLeads.map((lead) => (
              <div
                key={lead.id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-950">{lead.name}</p>
                    <p className="text-xs text-slate-500">
                      {lead.createdAtLabel} ·{" "}
                      {lead.source === "navbar-modal"
                        ? "Navbar Modal"
                        : "Contact Page"}
                    </p>
                  </div>
                  <select
                    aria-label={`Status for ${lead.name}`}
                    value={lead.status}
                    onChange={(e) =>
                      handleStatusChange(lead.id, e.target.value as LeadStatus)
                    }
                    className={`rounded-md border px-2 py-1 text-[11px] font-semibold ${getStatusClasses(
                      lead.status
                    )}`}
                  >
                    {STATUSES.map((st) => (
                      <option
                        key={st}
                        value={st}
                        className="bg-white text-slate-900"
                      >
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-3 space-y-1 text-xs">
                  <p className="text-[#263BBF]">{lead.email}</p>
                  {lead.phone && (
                    <p className="text-slate-700">
                      {lead.countryCode} {lead.phone}
                    </p>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {lead.topics.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-[#F3F1EC] px-2 py-0.5 text-[10px] font-semibold text-slate-700 uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {lead.notes && (
                  <p className="mt-2.5 line-clamp-2 text-xs text-slate-600">
                    {lead.notes}
                  </p>
                )}

                <div className="mt-4 flex items-center justify-end gap-2 border-t border-dashed border-slate-200 pt-3">
                  <button
                    type="button"
                    onClick={() => setSelectedLead(lead)}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-800"
                  >
                    Details
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFollowUpLead(lead);
                      setFollowUpText("");
                    }}
                    className="rounded-lg bg-[#DC4A20] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    + Note
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs">
              <span className="text-slate-500">
                Page {page} of {totalPages} ({filteredLeads.length} leads)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="cursor-pointer rounded-lg border border-slate-200 px-3 py-1.5 font-semibold text-slate-700 transition hover:border-slate-950 disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="cursor-pointer rounded-lg border border-slate-200 px-3 py-1.5 font-semibold text-slate-700 transition hover:border-slate-950 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Lead Details Modal */}
      {selectedLead && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-200 bg-[#141619] px-6 py-5 text-white">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-[#DC4A20] px-2 py-0.5 text-[10px] font-semibold tracking-[0.08em] uppercase">
                    {selectedLead.source === "navbar-modal"
                      ? "Navbar Modal"
                      : "Contact Page"}
                  </span>
                  <span className="text-xs text-white/60">
                    {selectedLead.createdAtLabel}
                  </span>
                </div>
                <h2 className="mt-2 text-xl font-semibold text-white">
                  {selectedLead.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-white/75 hover:bg-white/10 hover:text-white"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={16} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              {/* Quick contact actions */}
              <div className="flex flex-wrap gap-2">
                <a
                  href={`mailto:${selectedLead.email}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#141619] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#263BBF]"
                >
                  <HugeiconsIcon icon={Mail01Icon} size={14} />
                  <span>Email</span>
                </a>
                {selectedLead.phone && (
                  <>
                    <a
                      href={`tel:${selectedLead.countryCode}${selectedLead.phone}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 transition hover:border-slate-950"
                    >
                      <HugeiconsIcon icon={Call02Icon} size={14} />
                      <span>Call</span>
                    </a>
                    <a
                      href={buildWhatsAppUrl(selectedLead)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#143728] px-3.5 py-2 text-xs font-semibold text-white transition hover:opacity-90"
                    >
                      <HugeiconsIcon icon={Message01Icon} size={14} />
                      <span>WhatsApp</span>
                    </a>
                  </>
                )}
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-[#F9F8F6] p-4 sm:grid-cols-2">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.1em] text-slate-400 uppercase">
                    Email
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-900">
                    {selectedLead.email}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.1em] text-slate-400 uppercase">
                    Phone
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-900">
                    {selectedLead.phone
                      ? `${selectedLead.countryCode} ${selectedLead.phone}`
                      : "Not provided"}
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-[10px] font-semibold tracking-[0.1em] text-slate-400 uppercase">
                    Inquiry Topics
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {selectedLead.topics.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 shadow-xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div>
                <p className="text-[10px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                  Project Story / Notes
                </p>
                <p className="mt-1.5 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700">
                  {selectedLead.notes || "No additional project notes provided."}
                </p>
              </div>

              {/* Follow-up Timeline */}
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                    Follow-up History ({selectedLead.history.length})
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFollowUpLead(selectedLead);
                      setFollowUpText("");
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#DC4A20] hover:underline"
                  >
                    <HugeiconsIcon icon={Add01Icon} size={13} />
                    <span>Add note</span>
                  </button>
                </div>

                {selectedLead.history.length === 0 ? (
                  <p className="mt-2 rounded-xl border border-dashed border-slate-200 p-4 text-xs text-slate-400">
                    No follow-up notes logged yet.
                  </p>
                ) : (
                  <div className="mt-2 space-y-2">
                    {selectedLead.history.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-slate-200 bg-[#F9F8F6] p-3.5"
                      >
                        <p className="text-xs leading-relaxed text-slate-800">
                          {item.text}
                        </p>
                        <p className="mt-1.5 text-[10px] font-medium text-slate-400">
                          {new Date(item.createdAt).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Follow-up Modal */}
      {followUpLead && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold tracking-tight text-slate-950 uppercase">
                Add Follow-up Note
              </h3>
              <button
                type="button"
                onClick={() => setFollowUpLead(null)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:text-slate-950"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={15} />
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Logging update for{" "}
              <span className="font-semibold text-slate-900">
                {followUpLead.name}
              </span>
            </p>

            <textarea
              rows={4}
              value={followUpText}
              onChange={(e) => setFollowUpText(e.target.value)}
              placeholder="Called client, sent proposal, scheduled discovery call..."
              className="mt-4 w-full rounded-xl border border-slate-200 bg-[#F9F8F6] p-3.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#DC4A20] focus:bg-white focus:outline-none"
            />

            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setFollowUpLead(null)}
                className="cursor-pointer rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 uppercase hover:text-slate-950"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={savingNote || !followUpText.trim()}
                onClick={handleAddFollowUp}
                className="cursor-pointer rounded-lg bg-[#DC4A20] px-4 py-2 text-xs font-semibold text-white uppercase transition hover:bg-[#C63F18] disabled:opacity-50"
              >
                {savingNote ? "Saving..." : "Save Note"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
