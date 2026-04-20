"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Edit2,
  Save,
  X,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { formatUsd } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface Package {
  id: string;
  name: string;
  tier: string;
  minAmountUsd: number;
  returnPercentage: number;
  durationDays: number;
  isActive: boolean;
  _count: { selections: number };
}

export default function AdminPackagesPage() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Package>>({});
  const [saving, setSaving] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const res = await fetch("/api/admin/packages");
      const data = await res.json();
      if (data.success) setPackages(data.data);
    } catch {
      setError("Failed to load packages");
    } finally {
      setIsLoading(false);
    }
  };

  const startEdit = (pkg: Package) => {
    setEditingId(pkg.id);
    setEditForm({
      name: pkg.name,
      minAmountUsd: pkg.minAmountUsd,
      returnPercentage: pkg.returnPercentage,
      durationDays: pkg.durationDays,
      isActive: pkg.isActive,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
    setError(null);
  };

  const savePackage = async (id: string) => {
    setSaving(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/packages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...editForm }),
      });

      const data = await res.json();

      if (!data.success) {
        setError(data.error ?? "Failed to save");
        return;
      }

      setPackages((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, ...editForm } : p
        )
      );
      setEditingId(null);
      setSuccessId(id);
      setTimeout(() => setSuccessId(null), 2000);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold">
          Package Management
        </h1>
        <p className="text-muted mt-1 text-sm">
          Edit investment package details. Changes apply immediately.
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-danger/10 border border-danger/20 mb-6">
          <AlertCircle className="w-4 h-4 text-danger" />
          <p className="text-danger text-sm">{error}</p>
        </div>
      )}

      <div className="space-y-4">
        {packages.map((pkg, i) => (
          <motion.div
            key={pkg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={cn(
              "p-6 rounded-2xl border bg-navy-card transition-all duration-200",
              successId === pkg.id
                ? "border-success/30"
                : editingId === pkg.id
                ? "border-gold/30"
                : "border-white/10"
            )}
          >
            {editingId === pkg.id ? (
              // Edit mode
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gold text-xs font-semibold uppercase tracking-wider">
                    Editing — {pkg.tier}
                  </span>
                  <button
                    onClick={cancelEdit}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <X className="w-4 h-4 text-muted" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-muted text-xs uppercase tracking-wider mb-1 block">
                      Package Name
                    </label>
                    <input
                      type="text"
                      value={editForm.name ?? ""}
                      onChange={(e) =>
                        setEditForm((f) => ({
                          ...f,
                          name: e.target.value,
                        }))
                      }
                      className="w-full bg-navy border border-white/10 text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-muted text-xs uppercase tracking-wider mb-1 block">
                      Min. Amount (USD)
                    </label>
                    <input
                      type="number"
                      value={editForm.minAmountUsd ?? ""}
                      onChange={(e) =>
                        setEditForm((f) => ({
                          ...f,
                          minAmountUsd: parseFloat(e.target.value),
                        }))
                      }
                      className="w-full bg-navy border border-white/10 text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold transition-colors font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-muted text-xs uppercase tracking-wider mb-1 block">
                      Return Percentage (%)
                    </label>
                    <input
                      type="number"
                      value={editForm.returnPercentage ?? ""}
                      onChange={(e) =>
                        setEditForm((f) => ({
                          ...f,
                          returnPercentage: parseFloat(e.target.value),
                        }))
                      }
                      className="w-full bg-navy border border-white/10 text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold transition-colors font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-muted text-xs uppercase tracking-wider mb-1 block">
                      Duration (Days)
                    </label>
                    <input
                      type="number"
                      value={editForm.durationDays ?? ""}
                      onChange={(e) =>
                        setEditForm((f) => ({
                          ...f,
                          durationDays: parseInt(e.target.value),
                        }))
                      }
                      className="w-full bg-navy border border-white/10 text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold transition-colors font-mono"
                    />
                  </div>
                </div>

                {/* Active toggle */}
                <div className="flex items-center gap-3 mb-4">
                  <button
                    onClick={() =>
                      setEditForm((f) => ({
                        ...f,
                        isActive: !f.isActive,
                      }))
                    }
                    className={cn(
                      "relative w-10 h-6 rounded-full transition-colors duration-200",
                      editForm.isActive
                        ? "bg-success"
                        : "bg-white/20"
                    )}
                  >
                    <div
                      className={cn(
                        "absolute top-1 w-4 h-4 rounded-full bg-white transition-transform duration-200",
                        editForm.isActive
                          ? "translate-x-5"
                          : "translate-x-1"
                      )}
                    />
                  </button>
                  <span className="text-sm text-muted">
                    Package{" "}
                    {editForm.isActive ? "Active" : "Inactive"}
                  </span>
                </div>

                <button
                  onClick={() => savePackage(pkg.id)}
                  disabled={saving}
                  className="flex items-center gap-2 bg-gold text-navy font-semibold px-5 py-2.5 rounded-full text-sm hover:bg-gold-light transition-all disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            ) : (
              // View mode
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-muted text-xs uppercase tracking-wider">
                        {pkg.tier}
                      </span>
                      {!pkg.isActive && (
                        <span className="px-2 py-0.5 rounded-full bg-danger/10 text-danger text-xs">
                          Inactive
                        </span>
                      )}
                      {successId === pkg.id && (
                        <span className="flex items-center gap-1 text-success text-xs">
                          <CheckCircle className="w-3 h-3" />
                          Saved
                        </span>
                      )}
                    </div>
                    <h3 className="font-heading font-bold text-lg">
                      {pkg.name}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <div className="text-center">
                    <p className="font-mono font-bold text-white">
                      {formatUsd(pkg.minAmountUsd)}
                    </p>
                    <p className="text-muted text-xs">Min</p>
                  </div>
                  <div className="text-center">
                    <p className="font-mono font-bold text-success">
                      {pkg.returnPercentage}%
                    </p>
                    <p className="text-muted text-xs">ROI</p>
                  </div>
                  <div className="text-center">
                    <p className="font-mono font-bold text-white">
                      {pkg.durationDays}d
                    </p>
                    <p className="text-muted text-xs">Duration</p>
                  </div>
                  <div className="text-center">
                    <p className="font-mono font-bold text-gold">
                      {pkg._count.selections}
                    </p>
                    <p className="text-muted text-xs">Investors</p>
                  </div>
                  <button
                    onClick={() => startEdit(pkg)}
                    className="flex items-center gap-2 border border-white/10 text-white px-4 py-2 rounded-full text-sm hover:border-gold/30 hover:text-gold transition-all duration-200"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    Edit
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}