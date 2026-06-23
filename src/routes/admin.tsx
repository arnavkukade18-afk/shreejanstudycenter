import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  adminVerifyPassword,
  adminListGallery,
  adminUploadGalleryImage,
  adminDeleteGalleryImage,
  adminListSections,
  adminUpsertSection,
  adminDeleteSection,
} from "@/lib/admin.functions";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Panel — Shreejan Study Centre" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminPage,
});

type GalleryRow = {
  id: string;
  url: string;
  caption: string | null;
  sort_order: number;
  created_at: string;
};

type SectionRow = {
  id: string;
  title: string;
  body: string | null;
  image_url: string | null;
  sort_order: number;
  is_published: boolean;
};

const fileToBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => {
      const result = r.result as string;
      resolve(result.split(",")[1] ?? "");
    };
    r.onerror = reject;
    r.readAsDataURL(file);
  });

function AdminPage() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [tab, setTab] = useState<"gallery" | "sections">("gallery");

  if (!authed) {
    return (
      <div className="min-h-screen grid place-items-center bg-gradient-soft px-4">
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            try {
              await adminVerifyPassword({ data: { password } });
              setAuthed(true);
              toast.success("Welcome, admin");
            } catch {
              toast.error("Invalid password");
            }
          }}
          className="bg-card border border-border rounded-2xl shadow-elegant p-8 max-w-sm w-full"
        >
          <h1 className="text-2xl font-bold text-ink">Admin Login</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Enter the admin password to manage the website.
          </p>
          <input
            type="password"
            inputMode="numeric"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-5 w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            autoFocus
          />
          <button
            type="submit"
            className="mt-4 w-full bg-gradient-cyan text-primary-foreground py-3 rounded-xl font-semibold shadow-soft hover:shadow-glow transition-all"
          >
            Unlock
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-soft">
      <header className="bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-ink">Shreejan Admin</h1>
            <p className="text-xs text-muted-foreground">Manage gallery & custom sections</p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              className="text-sm px-4 py-2 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              View site
            </a>
            <button
              onClick={() => {
                setAuthed(false);
                setPassword("");
              }}
              className="text-sm px-4 py-2 rounded-full bg-secondary hover:bg-destructive hover:text-destructive-foreground transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex gap-2">
          {(["gallery", "sections"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 text-sm font-semibold border-b-2 transition-colors ${
                tab === t
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-ink"
              }`}
            >
              {t === "gallery" ? "Gallery Images" : "Custom Sections"}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {tab === "gallery" ? (
          <GalleryAdmin password={password} />
        ) : (
          <SectionsAdmin password={password} />
        )}
      </main>
    </div>
  );
}

function GalleryAdmin({ password }: { password: string }) {
  const [rows, setRows] = useState<GalleryRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{ done: number; total: number } | null>(
    null,
  );

  const refresh = async () => {
    setLoading(true);
    try {
      const data = await adminListGallery({ data: { password } });
      setRows(data as GalleryRow[]);
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const list = Array.from(files);
    setUploadProgress({ done: 0, total: list.length });
    let succeeded = 0;
    for (let i = 0; i < list.length; i++) {
      const file = list[i];
      try {
        const base64 = await fileToBase64(file);
        await adminUploadGalleryImage({
          data: {
            password,
            filename: file.name,
            contentType: file.type || "image/jpeg",
            base64,
          },
        });
        succeeded++;
      } catch (e) {
        toast.error(`${file.name}: ${(e as Error).message}`);
      }
      setUploadProgress({ done: i + 1, total: list.length });
    }
    setUploadProgress(null);
    toast.success(`Uploaded ${succeeded}/${list.length} image(s)`);
    refresh();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this image?")) return;
    try {
      await adminDeleteGalleryImage({ data: { password, id } });
      toast.success("Deleted");
      refresh();
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  return (
    <div>
      <div className="bg-card border border-border rounded-2xl p-6 shadow-soft">
        <h2 className="text-lg font-semibold text-ink">Upload Gallery Images</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Select one or many images at once. There is no limit — upload thousands if needed.
        </p>
        <label className="mt-4 block">
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => handleFiles(e.target.files)}
            className="block w-full text-sm file:mr-4 file:py-2.5 file:px-5 file:rounded-full file:border-0 file:bg-gradient-cyan file:text-primary-foreground file:font-semibold file:cursor-pointer hover:file:shadow-glow"
          />
        </label>
        {uploadProgress && (
          <div className="mt-4">
            <div className="text-xs text-muted-foreground mb-1">
              Uploading {uploadProgress.done}/{uploadProgress.total}…
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-cyan transition-all"
                style={{ width: `${(uploadProgress.done / uploadProgress.total) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <h3 className="font-semibold text-ink">
          All Images <span className="text-muted-foreground font-normal">({rows.length})</span>
        </h3>
        <button
          onClick={refresh}
          className="text-sm px-3 py-1.5 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground"
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <p className="mt-4 text-sm text-muted-foreground">Loading…</p>
      ) : rows.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">
          No images uploaded yet. Use the form above to add some.
        </p>
      ) : (
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {rows.map((r) => (
            <div
              key={r.id}
              className="group relative rounded-xl overflow-hidden border border-border bg-card aspect-square"
            >
              <img src={r.url} alt={r.caption ?? ""} className="w-full h-full object-cover" />
              <button
                onClick={() => handleDelete(r.id)}
                className="absolute top-2 right-2 px-2 py-1 text-xs rounded-full bg-destructive text-destructive-foreground opacity-0 group-hover:opacity-100 transition-opacity"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SectionsAdmin({ password }: { password: string }) {
  const [rows, setRows] = useState<SectionRow[]>([]);
  const [editing, setEditing] = useState<SectionRow | "new" | null>(null);

  const refresh = async () => {
    try {
      const data = await adminListSections({ data: { password } });
      setRows(data as SectionRow[]);
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-ink">Custom Sections</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Create homepage sections with your own text and image.
          </p>
        </div>
        <button
          onClick={() => setEditing("new")}
          className="px-4 py-2 rounded-full bg-gradient-cyan text-primary-foreground font-semibold shadow-soft hover:shadow-glow"
        >
          + New Section
        </button>
      </div>

      {editing && (
        <SectionEditor
          password={password}
          row={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            refresh();
          }}
        />
      )}

      <div className="mt-8 space-y-3">
        {rows.length === 0 && (
          <p className="text-sm text-muted-foreground">No custom sections yet.</p>
        )}
        {rows.map((r) => (
          <div
            key={r.id}
            className="bg-card border border-border rounded-xl p-4 flex items-center gap-4"
          >
            {r.image_url ? (
              <img
                src={r.image_url}
                alt=""
                className="w-20 h-20 object-cover rounded-lg shrink-0"
              />
            ) : (
              <div className="w-20 h-20 rounded-lg bg-muted shrink-0" />
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="font-semibold text-ink truncate">{r.title}</h4>
                {!r.is_published && (
                  <span className="text-[10px] uppercase font-bold bg-muted px-2 py-0.5 rounded-full">
                    Hidden
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2 mt-0.5">{r.body}</p>
            </div>
            <div className="flex flex-col gap-2 shrink-0">
              <button
                onClick={() => setEditing(r)}
                className="text-xs px-3 py-1.5 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground"
              >
                Edit
              </button>
              <button
                onClick={async () => {
                  if (!confirm("Delete this section?")) return;
                  try {
                    await adminDeleteSection({ data: { password, id: r.id } });
                    toast.success("Deleted");
                    refresh();
                  } catch (e) {
                    toast.error((e as Error).message);
                  }
                }}
                className="text-xs px-3 py-1.5 rounded-full bg-secondary hover:bg-destructive hover:text-destructive-foreground"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionEditor({
  password,
  row,
  onClose,
  onSaved,
}: {
  password: string;
  row: SectionRow | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [title, setTitle] = useState(row?.title ?? "");
  const [body, setBody] = useState(row?.body ?? "");
  const [sortOrder, setSortOrder] = useState(row?.sort_order ?? 0);
  const [isPublished, setIsPublished] = useState(row?.is_published ?? true);
  const [file, setFile] = useState<File | null>(null);
  const [removeImage, setRemoveImage] = useState(false);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    if (!title.trim()) {
      toast.error("Title is required");
      return;
    }
    setSaving(true);
    try {
      const data: Record<string, unknown> = {
        password,
        ...(row?.id ? { id: row.id } : {}),
        title: title.trim(),
        body: body.trim() || null,
        sort_order: sortOrder,
        is_published: isPublished,
      };
      if (file) {
        const base64 = await fileToBase64(file);
        data.filename = file.name;
        data.contentType = file.type || "image/jpeg";
        data.base64 = base64;
      } else if (removeImage) {
        data.remove_image = true;
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await adminUpsertSection({ data } as any);
      toast.success("Saved");
      onSaved();
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 grid place-items-center px-4 py-8 overflow-auto">
      <div className="bg-card border border-border rounded-2xl shadow-elegant p-6 max-w-lg w-full">
        <h3 className="text-lg font-semibold text-ink">
          {row ? "Edit Section" : "New Section"}
        </h3>
        <div className="mt-4 space-y-4">
          <div>
            <label className="text-sm font-medium">Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-border bg-background"
              placeholder="Section title"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Body</label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={5}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-border bg-background"
              placeholder="Section description..."
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium">Order</label>
              <input
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(parseInt(e.target.value) || 0)}
                className="mt-1 w-full px-3 py-2 rounded-lg border border-border bg-background"
              />
            </div>
            <label className="flex items-center gap-2 mt-6">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
              />
              <span className="text-sm">Show on site</span>
            </label>
          </div>
          <div>
            <label className="text-sm font-medium">Image (optional)</label>
            {row?.image_url && !file && (
              <div className="mt-2 flex items-center gap-3">
                <img src={row.image_url} alt="" className="w-20 h-20 object-cover rounded-lg" />
                <label className="text-xs flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={removeImage}
                    onChange={(e) => setRemoveImage(e.target.checked)}
                  />
                  Remove existing image
                </label>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="mt-2 block w-full text-sm file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-secondary file:cursor-pointer"
            />
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-full bg-secondary hover:bg-muted text-sm"
            disabled={saving}
          >
            Cancel
          </button>
          <button
            onClick={save}
            disabled={saving}
            className="px-5 py-2 rounded-full bg-gradient-cyan text-primary-foreground font-semibold text-sm shadow-soft disabled:opacity-50"
          >
            {saving ? "Saving…" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
