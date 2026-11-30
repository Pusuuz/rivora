import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Copy,
  Download,
  Filter,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  Users,
} from "lucide-react";
import { toast } from "sonner";

import {
  adminLogin,
  adminLogout,
  deleteLead,
  getAdminLeads,
  updateLeadStatus,
  type AdminLead,
} from "@/lib/admin";
import { Logo } from "@/components/site/logo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "RIVORA Admin — Leads CRM" }],
  }),
  component: AdminPage,
});

type LeadStatus = AdminLead["status"];

const statusLabels: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  in_progress: "In progress",
  completed: "Completed",
};

const statusBadgeStyles: Record<LeadStatus, string> = {
  new: "border-primary/40 bg-primary/15 text-primary",
  contacted: "border-amber-400/40 bg-amber-400/15 text-amber-300",
  in_progress: "border-violet-400/40 bg-violet-400/15 text-violet-300",
  completed: "border-accent/40 bg-accent/15 text-accent",
};

const statusOptions: Array<{
  value: "all" | LeadStatus;
  label: string;
}> = [
  { value: "all", label: "All statuses" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "in_progress", label: "In progress" },
  { value: "completed", label: "Completed" },
];

function csvEscape(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

function safeTelHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+\-() ]/g, "");
  return `tel:${cleaned}`;
}

function AdminPage() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [leads, setLeads] = useState<AdminLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [loggingIn, setLoggingIn] = useState(false);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | LeadStatus>("all");

  const loadLeads = async () => {
    setLoading(true);
    setError("");

    try {
      const result = await getAdminLeads();

      if (!result.authenticated) {
        setAuthenticated(false);
        setLeads([]);
        return;
      }

      if (!result.success) {
        setError(result.error ?? "Failed to load leads");
        return;
      }

      setAuthenticated(true);
      setLeads(result.leads);
    } catch (err) {
      console.error(err);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadLeads();
  }, []);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoggingIn(true);
    setError("");

    try {
      const result = await adminLogin({ data: { password } });

      if (!result.success) {
        setError(result.error ?? "Invalid password");
        return;
      }

      setPassword("");
      await loadLeads();
    } catch (err) {
      console.error(err);
      setError("Login failed");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await adminLogout();
    } finally {
      setAuthenticated(false);
      setLeads([]);
    }
  };

  const handleStatusChange = async (id: string, status: LeadStatus) => {
    setError("");

    try {
      const result = await updateLeadStatus({ data: { id, status } });

      if (!result.success) {
        setError(result.error ?? "Failed to update status");
        return;
      }

      setLeads((current) => current.map((lead) => (lead.id === id ? { ...lead, status } : lead)));
      toast.success(`Marked as ${statusLabels[status]}`);
    } catch (err) {
      console.error(err);
      setError("Failed to update status");
    }
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    setError("");

    try {
      const result = await deleteLead({ data: { id } });
      if (!result.success) {
        setError(result.error ?? "Failed to delete lead");
        return;
      }

      setLeads((current) => current.filter((lead) => lead.id !== id));
      setConfirmDeleteId(null);
      toast.success("Lead deleted");
    } catch (err) {
      console.error(err);
      setError("Failed to delete lead");
    } finally {
      setDeletingId(null);
    }
  };

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${label} copied`);
    } catch {
      toast.error("Copy failed");
    }
  };

  const filteredLeads = useMemo(() => {
    const query = search.trim().toLowerCase();

    return [...leads]
      .filter((lead) => statusFilter === "all" || lead.status === statusFilter)
      .filter((lead) => {
        if (!query) return true;
        return [lead.name, lead.company, lead.email, lead.phone ?? "", lead.message].some((value) =>
          value.toLowerCase().includes(query),
        );
      })
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }, [leads, search, statusFilter]);

  const exportCsv = () => {
    const headers = ["Name", "Company", "Email", "Phone", "Status", "Message", "Created At"];
    const rows = filteredLeads.map((l) =>
      [
        csvEscape(l.name),
        csvEscape(l.company),
        csvEscape(l.email),
        csvEscape(l.phone ?? ""),
        csvEscape(l.status),
        csvEscape(l.message),
        csvEscape(l.created_at),
      ].join(","),
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `rivora-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const newCount = leads.filter((lead) => lead.status === "new").length;
  const contactedCount = leads.filter((lead) => lead.status === "contacted").length;
  const inProgressCount = leads.filter((lead) => lead.status === "in_progress").length;
  const completedCount = leads.filter((lead) => lead.status === "completed").length;

  if (loading) {
    return (
      <main className="mesh-bg flex min-h-screen items-center justify-center bg-background px-5">
        <div className="glass rounded-2xl px-6 py-4 text-sm text-muted-foreground">
          Loading RIVORA Admin…
        </div>
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main className="mesh-bg flex min-h-screen items-center justify-center bg-background px-5">
        <div className="glass w-full max-w-md rounded-3xl p-8">
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <Logo />
              <Link
                to="/"
                className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="size-3.5" />
                Back to site
              </Link>
            </div>

            <h1 className="mt-6 text-2xl font-semibold tracking-tight">Admin panel</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Sign in to manage incoming RIVORA leads.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Admin password"
                required
                className="mt-2 h-11 w-full rounded-xl border border-border bg-card px-4 text-sm outline-none transition focus:border-primary"
              />
            </div>

            {error ? <p className="text-sm text-red-400">{error}</p> : null}

            <button
              type="submit"
              disabled={loggingIn}
              className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {loggingIn ? "Signing in…" : "Sign in"}
              <ArrowRight className="size-4" />
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Logo />
              <span className="rounded-full border border-border bg-card px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                CRM
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight">Leads pipeline</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage incoming requests from the RIVORA landing page.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              to="/"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm transition hover:bg-secondary"
            >
              <ArrowLeft className="size-4" />
              Website
            </Link>

            <button
              type="button"
              onClick={exportCsv}
              disabled={filteredLeads.length === 0}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm transition hover:bg-secondary disabled:opacity-40"
            >
              <Download className="size-4" />
              Export CSV
            </button>

            <button
              type="button"
              onClick={() => void loadLeads()}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm transition hover:bg-secondary"
            >
              <RefreshCw className="size-4" />
              Refresh
            </button>

            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm transition hover:bg-secondary"
            >
              <LogOut className="size-4" />
              Logout
            </button>
          </div>
        </header>

        {error ? (
          <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        ) : null}

        {/* Pipeline statistics */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="glass rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">Total leads</p>
              <Users className="size-4 text-muted-foreground" />
            </div>
            <p className="mt-2 font-mono text-3xl font-semibold">{leads.length}</p>
          </div>

          <div className="glass rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">New</p>
              <span className="size-2.5 rounded-full bg-primary" />
            </div>
            <p className="mt-2 font-mono text-3xl font-semibold">{newCount}</p>
          </div>

          <div className="glass rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">Contacted</p>
              <MessageSquare className="size-4 text-amber-300" />
            </div>
            <p className="mt-2 font-mono text-3xl font-semibold">{contactedCount}</p>
          </div>

          <div className="glass rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">In progress</p>
              <Clock3 className="size-4 text-violet-300" />
            </div>
            <p className="mt-2 font-mono text-3xl font-semibold">{inProgressCount}</p>
          </div>

          <div className="glass rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">Completed</p>
              <CheckCircle2 className="size-4 text-accent" />
            </div>
            <p className="mt-2 font-mono text-3xl font-semibold">{completedCount}</p>
          </div>
        </div>

        {/* Search and filters */}
        <div className="glass mb-6 rounded-2xl p-4">
          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, company, email, phone or message..."
                className="h-11 w-full rounded-xl border border-border bg-card pl-10 pr-4 text-sm outline-none transition focus:border-primary"
              />
            </div>

            <div className="relative lg:w-56">
              <Filter className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as "all" | LeadStatus)}
                className="h-11 w-full appearance-none rounded-xl border border-border bg-card pl-10 pr-4 text-sm outline-none transition focus:border-primary"
              >
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-3 font-mono text-xs text-muted-foreground">
            Showing {filteredLeads.length} of {leads.length} leads
          </div>
        </div>

        {/* Leads list */}
        <div className="space-y-4">
          {filteredLeads.length === 0 ? (
            <div className="glass rounded-2xl p-10 text-center">
              <p className="text-muted-foreground">
                {leads.length === 0 ? "No leads yet." : "No leads match your search or filter."}
              </p>
            </div>
          ) : (
            filteredLeads.map((lead) => (
              <article
                key={lead.id}
                className="glass rounded-2xl p-5 transition hover:border-primary/25 sm:p-6"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-lg font-semibold">{lead.name}</h2>

                      <span
                        className={cn(
                          "rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium",
                          statusBadgeStyles[lead.status],
                        )}
                      >
                        {statusLabels[lead.status]}
                      </span>
                    </div>

                    <p className="mt-1 text-sm font-medium text-muted-foreground">{lead.company}</p>

                    <div className="mt-4 flex flex-wrap gap-3 text-sm">
                      <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/60 px-3 py-1.5">
                        <Mail className="size-3.5 text-primary" />
                        <a href={`mailto:${lead.email}`} className="hover:underline">
                          {lead.email}
                        </a>
                        <button
                          type="button"
                          onClick={() => void handleCopy(lead.email, "Email")}
                          aria-label="Copy email"
                          className="cursor-pointer text-muted-foreground hover:text-foreground"
                        >
                          <Copy className="size-3.5" />
                        </button>
                      </div>

                      {lead.phone ? (
                        <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/60 px-3 py-1.5">
                          <Phone className="size-3.5 text-accent" />
                          <a href={safeTelHref(lead.phone)} className="hover:underline">
                            {lead.phone}
                          </a>
                          <button
                            type="button"
                            onClick={() => void handleCopy(lead.phone ?? "", "Phone")}
                            aria-label="Copy phone"
                            className="cursor-pointer text-muted-foreground hover:text-foreground"
                          >
                            <Copy className="size-3.5" />
                          </button>
                        </div>
                      ) : null}
                    </div>

                    <div className="mt-4 rounded-xl border border-border bg-card/60 p-4">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        Request
                      </p>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">
                        {lead.message}
                      </p>
                    </div>

                    <p className="mt-4 font-mono text-xs text-muted-foreground">
                      {new Date(lead.created_at).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex w-full shrink-0 flex-col gap-2 lg:w-52">
                    <label htmlFor={`status-${lead.id}`} className="text-xs text-muted-foreground">
                      Pipeline status
                    </label>

                    <select
                      id={`status-${lead.id}`}
                      value={lead.status}
                      onChange={(e) =>
                        void handleStatusChange(lead.id, e.target.value as LeadStatus)
                      }
                      className="h-10 w-full rounded-xl border border-border bg-card px-3 text-sm outline-none focus:border-primary"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="in_progress">In progress</option>
                      <option value="completed">Completed</option>
                    </select>

                    {confirmDeleteId === lead.id ? (
                      <div className="mt-1 grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          disabled={deletingId === lead.id}
                          onClick={() => void handleDelete(lead.id)}
                          className="inline-flex h-9 cursor-pointer items-center justify-center rounded-xl border border-destructive/60 bg-destructive/20 px-2 text-xs font-medium text-red-200 transition hover:bg-destructive/30 disabled:opacity-40"
                        >
                          {deletingId === lead.id ? "Deleting…" : "Confirm"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="inline-flex h-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-card/60 px-2 text-xs text-muted-foreground transition hover:text-foreground"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(lead.id)}
                        className="mt-1 inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-border bg-card/50 px-3 text-xs text-muted-foreground transition hover:border-destructive/50 hover:bg-destructive/10 hover:text-red-300"
                      >
                        <Trash2 className="size-3.5" />
                        Delete lead
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
