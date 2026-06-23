import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

// NOTE: Admin password is intentionally simple per user request ("9999").
// All write operations go through server functions that validate this password
// before touching the database with the service role client.
const ADMIN_PASSWORD = "9999";
const SIGNED_URL_TTL_SECONDS = 60 * 60 * 24 * 365 * 10; // 10 years

function assertAdmin(password: string) {
  if (password !== ADMIN_PASSWORD) {
    throw new Error("Invalid admin password");
  }
}

// ---------- Public reads ----------

export const listGalleryImages = createServerFn({ method: "GET" }).handler(
  async () => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin
      .from("gallery_images")
      .select("id, url, caption, sort_order")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });
    if (error) throw new Error(error.message);
    return data ?? [];
  },
);

export const listCustomSections = createServerFn({ method: "GET" }).handler(
  async () => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin
      .from("custom_sections")
      .select("id, title, body, image_url, sort_order, is_published")
      .eq("is_published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });
    if (error) throw new Error(error.message);
    return data ?? [];
  },
);

// ---------- Admin: gallery ----------

export const adminListGallery = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ password: z.string() }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.password);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: rows, error } = await supabaseAdmin
      .from("gallery_images")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });
    if (error) throw new Error(error.message);
    return rows ?? [];
  });

export const adminUploadGalleryImage = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z
      .object({
        password: z.string(),
        filename: z.string().min(1).max(200),
        contentType: z.string().min(1).max(100),
        base64: z.string().min(1),
        caption: z.string().max(500).optional(),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    assertAdmin(data.password);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const safeName = data.filename.replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `gallery/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}`;
    const buffer = Uint8Array.from(atob(data.base64), (c) => c.charCodeAt(0));

    const { error: upErr } = await supabaseAdmin.storage
      .from("site-media")
      .upload(path, buffer, { contentType: data.contentType, upsert: false });
    if (upErr) throw new Error(`Upload failed: ${upErr.message}`);

    const { data: signed, error: signErr } = await supabaseAdmin.storage
      .from("site-media")
      .createSignedUrl(path, SIGNED_URL_TTL_SECONDS);
    if (signErr || !signed) throw new Error(`Sign failed: ${signErr?.message}`);

    const { data: row, error: insErr } = await supabaseAdmin
      .from("gallery_images")
      .insert({
        url: signed.signedUrl,
        storage_path: path,
        caption: data.caption ?? null,
      })
      .select()
      .single();
    if (insErr) throw new Error(insErr.message);
    return row;
  });

export const adminUpdateGalleryImage = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z
      .object({
        password: z.string(),
        id: z.string().uuid(),
        caption: z.string().max(500).nullable().optional(),
        sort_order: z.number().int().optional(),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    assertAdmin(data.password);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const patch: { caption?: string | null; sort_order?: number } = {};
    if (data.caption !== undefined) patch.caption = data.caption;
    if (data.sort_order !== undefined) patch.sort_order = data.sort_order;
    const { error } = await supabaseAdmin
      .from("gallery_images")
      .update(patch)
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const adminDeleteGalleryImage = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ password: z.string(), id: z.string().uuid() }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.password);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row } = await supabaseAdmin
      .from("gallery_images")
      .select("storage_path")
      .eq("id", data.id)
      .maybeSingle();
    if (row?.storage_path) {
      await supabaseAdmin.storage.from("site-media").remove([row.storage_path]);
    }
    const { error } = await supabaseAdmin.from("gallery_images").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

// ---------- Admin: custom sections ----------

export const adminListSections = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ password: z.string() }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.password);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: rows, error } = await supabaseAdmin
      .from("custom_sections")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });
    if (error) throw new Error(error.message);
    return rows ?? [];
  });

export const adminUpsertSection = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z
      .object({
        password: z.string(),
        id: z.string().uuid().optional(),
        title: z.string().min(1).max(200),
        body: z.string().max(5000).nullable().optional(),
        sort_order: z.number().int().optional(),
        is_published: z.boolean().optional(),
        // optional new image
        filename: z.string().max(200).optional(),
        contentType: z.string().max(100).optional(),
        base64: z.string().optional(),
        remove_image: z.boolean().optional(),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    assertAdmin(data.password);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    let image_url: string | null | undefined = undefined;
    let storage_path: string | null | undefined = undefined;

    if (data.filename && data.contentType && data.base64) {
      const safeName = data.filename.replace(/[^a-zA-Z0-9._-]/g, "_");
      const path = `sections/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}`;
      const buffer = Uint8Array.from(atob(data.base64), (c) => c.charCodeAt(0));
      const { error: upErr } = await supabaseAdmin.storage
        .from("site-media")
        .upload(path, buffer, { contentType: data.contentType, upsert: false });
      if (upErr) throw new Error(`Upload failed: ${upErr.message}`);
      const { data: signed, error: signErr } = await supabaseAdmin.storage
        .from("site-media")
        .createSignedUrl(path, SIGNED_URL_TTL_SECONDS);
      if (signErr || !signed) throw new Error(`Sign failed: ${signErr?.message}`);
      image_url = signed.signedUrl;
      storage_path = path;
    } else if (data.remove_image) {
      image_url = null;
      storage_path = null;
    }

    if (data.id) {
      // remove old image file if replacing or removing
      if (image_url !== undefined) {
        const { data: existing } = await supabaseAdmin
          .from("custom_sections")
          .select("storage_path")
          .eq("id", data.id)
          .maybeSingle();
        if (existing?.storage_path) {
          await supabaseAdmin.storage.from("site-media").remove([existing.storage_path]);
        }
      }

      const patch: {
        title: string;
        body: string | null;
        updated_at: string;
        sort_order?: number;
        is_published?: boolean;
        image_url?: string | null;
        storage_path?: string | null;
      } = {
        title: data.title,
        body: data.body ?? null,
        updated_at: new Date().toISOString(),
      };
      if (data.sort_order !== undefined) patch.sort_order = data.sort_order;
      if (data.is_published !== undefined) patch.is_published = data.is_published;
      if (image_url !== undefined) {
        patch.image_url = image_url;
        patch.storage_path = storage_path ?? null;
      }
      const { data: row, error } = await supabaseAdmin
        .from("custom_sections")
        .update(patch)
        .eq("id", data.id)
        .select()
        .single();
      if (error) throw new Error(error.message);
      return row;
    } else {
      const { data: row, error } = await supabaseAdmin
        .from("custom_sections")
        .insert({
          title: data.title,
          body: data.body ?? null,
          image_url: image_url ?? null,
          storage_path: storage_path ?? null,
          sort_order: data.sort_order ?? 0,
          is_published: data.is_published ?? true,
        })
        .select()
        .single();
      if (error) throw new Error(error.message);
      return row;
    }
  });

export const adminDeleteSection = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ password: z.string(), id: z.string().uuid() }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.password);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row } = await supabaseAdmin
      .from("custom_sections")
      .select("storage_path")
      .eq("id", data.id)
      .maybeSingle();
    if (row?.storage_path) {
      await supabaseAdmin.storage.from("site-media").remove([row.storage_path]);
    }
    const { error } = await supabaseAdmin.from("custom_sections").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const adminVerifyPassword = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ password: z.string() }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.password);
    return { ok: true };
  });
