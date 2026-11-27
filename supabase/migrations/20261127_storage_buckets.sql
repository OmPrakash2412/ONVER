-- ONVER Storage Buckets & RLS Policies
-- Bucket: onver-media (business logos, covers, gallery, catalogue, student avatars & portfolio)

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'onver-media',
  'onver-media',
  TRUE,
  5242880, -- 5 MB
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']
)
ON CONFLICT (id) DO UPDATE
SET public = TRUE,
    file_size_limit = 5242880,
    allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];

-- Public read access for published storefront/catalogue/portfolio media
DROP POLICY IF EXISTS "Public read onver-media" ON storage.objects;
CREATE POLICY "Public read onver-media"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'onver-media');

-- Authenticated users can upload, view, update, and delete only within their own UID folder
DROP POLICY IF EXISTS "Users upload own onver-media" ON storage.objects;
CREATE POLICY "Users upload own onver-media"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'onver-media'
    AND (storage.foldername(name))[1] = (select auth.uid())::text
  );

DROP POLICY IF EXISTS "Users update own onver-media" ON storage.objects;
CREATE POLICY "Users update own onver-media"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'onver-media'
    AND (storage.foldername(name))[1] = (select auth.uid())::text
  )
  WITH CHECK (
    bucket_id = 'onver-media'
    AND (storage.foldername(name))[1] = (select auth.uid())::text
  );

DROP POLICY IF EXISTS "Users delete own onver-media" ON storage.objects;
CREATE POLICY "Users delete own onver-media"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'onver-media'
    AND (storage.foldername(name))[1] = (select auth.uid())::text
  );
