import { NextResponse } from "next/server";

const tokenCache = new Map<string, { uid: string; email?: string; exp: number }>();

export async function verifyAuth(
  request: Request
): Promise<{ error: NextResponse | null; uid?: string; email?: string }> {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return {
      error: NextResponse.json(
        { error: "Unauthorized: Missing authentication token" },
        { status: 401 }
      ),
    };
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return {
      error: NextResponse.json(
        { error: "Unauthorized: Empty token" },
        { status: 401 }
      ),
    };
  }

  const cached = tokenCache.get(token);
  if (cached && cached.exp > Date.now()) {
    return { error: null, uid: cached.uid, email: cached.email };
  }

  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey) {
    return {
      error: NextResponse.json(
        { error: "Server misconfiguration: Firebase API key missing" },
        { status: 500 }
      ),
    };
  }

  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken: token }),
      }
    );

    if (!res.ok) {
      tokenCache.delete(token);
      return {
        error: NextResponse.json(
          { error: "Unauthorized: Invalid or expired token" },
          { status: 401 }
        ),
      };
    }

    const data = await res.json();
    const user = data?.users?.[0];
    if (!user?.localId) {
      return {
        error: NextResponse.json(
          { error: "Unauthorized: User not found" },
          { status: 401 }
        ),
      };
    }

    tokenCache.set(token, {
      uid: user.localId,
      email: user.email,
      exp: Date.now() + 5 * 60 * 1000,
    });

    if (tokenCache.size > 100) {
      const now = Date.now();
      for (const [k, v] of tokenCache) {
        if (v.exp < now) tokenCache.delete(k);
      }
    }

    return { error: null, uid: user.localId, email: user.email };
  } catch (err) {
    console.error("Auth verification error:", err);
    return {
      error: NextResponse.json(
        { error: "Authentication verification failed" },
        { status: 401 }
      ),
    };
  }
}
