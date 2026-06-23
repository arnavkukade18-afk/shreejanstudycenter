ALTER PUBLICATION supabase_realtime ADD TABLE public.gallery_images;
ALTER PUBLICATION supabase_realtime ADD TABLE public.custom_sections;
ALTER TABLE public.gallery_images REPLICA IDENTITY FULL;
ALTER TABLE public.custom_sections REPLICA IDENTITY FULL;