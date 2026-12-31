"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { API_BASE } from "@/lib/api";
import { authHeaders, useSession } from "@/lib/auth-client";
import BookDetails, { type Book } from "../_component/Book-Details";
import { Spinner } from "@/components/ui/spinner";

export default function BookDetailsPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const { data: session, isPending } = useSession();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    document.title = book?.title ? `BookNook | ${book.title}` : "BookNook | Book Details";
  }, [book?.title]);

  useEffect(() => {
    if (!id || isPending) return;
    if (!session?.user) return;

    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        const headers = await authHeaders();
        const res = await fetch(`${API_BASE}/books/${id}`, { cache: "no-store", headers });
        const data = await res.json().catch(() => null);
        if (!res.ok) {
          throw new Error(data?.message || "Book not found.");
        }
        if (!cancelled) {
          setBook(data as Book);
          setError(null);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Failed to load book.");
          setBook(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [id, isPending, session?.user, refreshKey]);

  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-16 w-16">
          <Spinner />
        </div>
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Sign in required</h1>
        <p className="mt-2 text-muted-foreground">Please sign in to view book details.</p>
        <Link
          href={`/login?callbackUrl=${encodeURIComponent(`/books/${id || ""}`)}`}
          className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          Go to Login
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-16 w-16">
          <Spinner />
        </div>
      </div>
    );
  }

  if (error || !book?._id) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Book not found</h1>
        <p className="mt-2 text-muted-foreground">{error || "The book you are looking for does not exist."}</p>
        <Link
          href="/books"
          className="mt-6 inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-accent"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Books
        </Link>
      </div>
    );
  }

  return (
    <div>
      <BookDetails book={book} onBorrowed={() => setRefreshKey((k) => k + 1)} />
    </div>
  );
}
