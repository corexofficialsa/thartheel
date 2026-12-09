-- Teachers upload teaching notes straight from the browser now
-- (lib/storage/browser-upload), into their own folder: {uid}/... The old
-- insert policy let any teacher write anywhere in the bucket, including
-- another teacher's folder. Limit it to the uploader's own folder.
drop policy teaching_notes_teacher_write on storage.objects;
create policy teaching_notes_teacher_write on storage.objects for insert
  with check (
    bucket_id = 'teaching-notes'
    and (public.is_active_role('teacher') or public.is_active_role('admin'))
    and (storage.foldername(objects.name))[1] = auth.uid()::text
  );
