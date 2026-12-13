UPDATE storage.buckets
SET
  public = true,
  file_size_limit = 20971520,
  allowed_mime_types = ARRAY[
    'image/png',
    'image/jpeg',
    'image/webp',
    'image/gif',
    'audio/mpeg',
    'audio/mp3'
  ]
WHERE id = 'russia-assets';
