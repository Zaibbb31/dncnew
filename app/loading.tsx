import Image from "next/image";

export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B0C0E]"
    >
      <Image
        src="/Loading.gif"
        alt="Loading DesignnCode Studio"
        width={180}
        height={180}
        unoptimized
        loading="eager"
        className="h-32 w-32 object-contain sm:h-40 sm:w-40"
      />
    </div>
  );
}
