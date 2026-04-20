"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Edit2,
  Save,
  X,
  CheckCircle,
  AlertCircle,
  Users,
} from "lucide-react";
import { formatUsd } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

interface Selection {
  id: string;
  cryptoType: string;
  status: string;
  amountUsd: number;
  roiBalance: number;
  createdAt: string;
  package: {
    name: string;
    returnPercentage: number;
  };
}

interface User {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  role: string;
  createdAt: string;
  selections: Selection[];
}

const statusOptions = [
  "PENDING",
  "PAYMENT_SENT",
  "CONFIRMED",
  "ACTIVE",
  "COMPLETED",
  "CANCELLED",
];

const statusColors: Record<string, string> = {
  PENDING: "text-gold bg-gold/10 border-gold/20",
  PAYMENT_SENT: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  CONFIRMED: "text-success bg-success/10 border-success/20",
  ACTIVE: "text-success bg-success/10 border-success/20",
  COMPLETED: "text-muted bg-white/5 border-white/10",
  CANCELLED: "text-danger bg-danger/10 border-danger/20",
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editingSelectionId, setEditingSelectionId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<{
    roiBalance: string;
    status: string;
  }>({ roiBalance: "", status: "" });
  const [saving, setSaving] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/admin/users");
      const data = await res.json();
      if (data.success) setUsers(data.data);
    } catch {
      setError("Failed to load users");
    } finally {
      setIsLoading(false);
    }
  };

  const startEdit = (selection: Selection) => {
    setEditingSelectionId(selection.id);
    setEditForm({
      roiBalance: selection.roiBalance.toString(),
      status: selection.status,
    });
  };

  const cancelEdit = () => {
    setEditingSelectionId(null);
    setEditForm({ roiBalance: "", status: "" });
    setError(null);
  };

  const saveROI = async (selectionId: string) => {
    setSaving(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          selectionId,
          roiBalance: parseFloat(editForm.roiBalance) || 0,
          status: editForm.status,
        }),
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.error ?? "Failed to save");
        return;
      }

      // Update local state
      setUsers((prev) =>
        prev.map((u) => ({
          ...u,
          selections: u.selections.map((s) =>
            s.id === selectionId
              ? {
                  ...s,
                  roiBalance:
                    parseFloat(editForm.roiBalance) || 0,
                  status: editForm.status,
                }
              : s
          ),
        }))
      );

      setEditingSelectionId(null);
      setSuccessId(selectionId);
      setTimeout(() => setSuccessId(null), 2000);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.firstName?.toLowerCase().includes(search.toLowerCase()) ||
      u.lastName?.toLowerCase().includes(search.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold">
            User Management
          </h1>
          <p className="text-muted mt-1 text-sm">
            View all users, their package selections, and edit ROI
            balances.
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-navy-card border border-white/10 text-sm text-muted">
          <Users className="w-4 h-4" />
          {users.length} total users
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
        <input
          type="text"
          placeholder="Search by email or name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-navy-card border border-white/10 text-white placeholder:text-muted/50 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
        />
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-danger/10 border border-danger/20 mb-6">
          <AlertCircle className="w-4 h-4 text-danger" />
          <p className="text-danger text-sm">{error}</p>
        </div>
      )}

      {/* Users list */}
      <div className="space-y-4">
        {filteredUsers.length === 0 ? (
          <div className="text-center py-16 text-muted">
            <Users className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No users found</p>
          </div>
        ) : (
          filteredUsers.map((user, i) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="p-6 rounded-2xl border border-white/10 bg-navy-card"
            >
              {/* User info */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <p className="font-semibold text-white">
                    {user.firstName || user.lastName
                      ? `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim()
                      : "—"}
                  </p>
                  <p className="text-muted text-sm">
                    {user.email}
                  </p>
                  <p className="text-muted/60 text-xs mt-1">
                    Joined:{" "}
                    {format(
                      new Date(user.createdAt),
                      "MMM d, yyyy"
                    )}
                  </p>
                </div>
                <span
                  className={cn(
                    "px-2 py-1 rounded-full text-xs font-medium border",
                    user.role === "ADMIN"
                      ? "text-gold bg-gold/10 border-gold/20"
                      : "text-muted bg-white/5 border-white/10"
                  )}
                >
                  {user.role}
                </span>
              </div>

              {/* Selections */}
              {user.selections.length === 0 ? (
                <p className="text-muted text-xs italic">
                  No package selected yet
                </p>
              ) : (
                <div className="space-y-3">
                  {user.selections.map((sel) => (
                    <div
                      key={sel.id}
                      className={cn(
                        "p-4 rounded-xl border",
                        successId === sel.id
                          ? "border-success/30 bg-success/5"
                          : "border-white/5 bg-white/2"
                      )}
                    >
                      {editingSelectionId === sel.id ? (
                        // Edit mode
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <p className="text-sm font-medium text-gold">
                              Editing — {sel.package.name}
                            </p>
                            <button
                              onClick={cancelEdit}
                              className="p-1 rounded-lg hover:bg-white/10 transition-colors"
                            >
                              <X className="w-4 h-4 text-muted" />
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                            <div>
                              <label className="text-muted text-xs uppercase tracking-wider mb-1 block">
                                ROI Balance (USD)
                              </label>
                              <input
                                type="number"
                                value={editForm.roiBalance}
                                onChange={(e) =>
                                  setEditForm((f) => ({
                                    ...f,
                                    roiBalance: e.target.value,
                                  }))
                                }
                                className="w-full bg-navy border border-white/10 text-white rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-gold transition-colors font-mono"
                              />
                            </div>
                            <div>
                              <label className="text-muted text-xs uppercase tracking-wider mb-1 block">
                                Status
                              </label>
                              <select
                                value={editForm.status}
                                onChange={(e) =>
                                  setEditForm((f) => ({
                                    ...f,
                                    status: e.target.value,
                                  }))
                                }
                                className="w-full bg-navy border border-white/10 text-white rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-gold transition-colors"
                              >
                                {statusOptions.map((s) => (
                                  <option key={s} value={s}>
                                    {s.replace("_", " ")}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          <button
                            onClick={() => saveROI(sel.id)}
                            disabled={saving}
                            className="flex items-center gap-2 bg-gold text-navy font-semibold px-4 py-2 rounded-full text-sm hover:bg-gold-light transition-all disabled:opacity-50"
                          >
                            <Save className="w-3.5 h-3.5" />
                            {saving ? "Saving..." : "Save"}
                          </button>
                        </div>
                      ) : (
                        // View mode
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-4">
                            <div>
                              <p className="text-xs text-muted">
                                Package
                              </p>
                              <p className="text-sm font-medium text-white">
                                {sel.package.name}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-muted">
                                Crypto
                              </p>
                              <p className="text-sm font-mono text-white">
                                {sel.cryptoType}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-muted">
                                Amount
                              </p>
                              <p className="text-sm font-mono text-white">
                                {sel.amountUsd > 0
                                  ? formatUsd(sel.amountUsd)
                                  : "—"}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-muted">
                                ROI Balance
                              </p>
                              <p className="text-sm font-mono text-success font-bold">
                                {formatUsd(sel.roiBalance)}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            {successId === sel.id && (
                              <span className="flex items-center gap-1 text-success text-xs">
                                <CheckCircle className="w-3 h-3" />
                                Saved
                              </span>
                            )}
                            <span
                              className={cn(
                                "px-2 py-1 rounded-lg text-xs font-medium border",
                                statusColors[sel.status] ??
                                  "text-muted bg-white/5 border-white/10"
                              )}
                            >
                              {sel.status.replace("_", " ")}
                            </span>
                            <button
                              onClick={() => startEdit(sel)}
                              className="flex items-center gap-1.5 border border-white/10 text-muted hover:text-gold hover:border-gold/30 px-3 py-1.5 rounded-full text-xs transition-all"
                            >
                              <Edit2 className="w-3 h-3" />
                              Edit ROI
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}