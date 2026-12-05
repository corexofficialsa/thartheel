-- Homework recordings are deleted once the teacher grades them (keeps the
-- free storage from filling up). The grade, feedback and any text answer
-- stay. clear_submission_media() clears the recording paths; the app then
-- removes the files from storage.
--
-- Both submission triggers would otherwise treat that update as a student
-- edit: the rules trigger rejects it ("already_graded" / "past_due") and the
-- notify trigger tells the teacher the student "resubmitted". The function
-- sets a transaction-local flag that both skip on.

create or replace function public.enforce_homework_submission_rules()
returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_homework public.homework;
  v_has_grant boolean;
begin
  if current_setting('app.clearing_media', true) = 'on' then
    return new;
  end if;

  -- An upsert that hits an existing row fires this BEFORE INSERT first and
  -- then BEFORE UPDATE on the conflict path; leave all checks (and consuming
  -- a grant) to the UPDATE pass so a grant isn't used up twice.
  if tg_op = 'INSERT' and exists (
    select 1 from public.homework_submissions
    where homework_id = new.homework_id and student_id = new.student_id
  ) then
    return new;
  end if;

  select * into v_homework from public.homework where id = new.homework_id;

  if (new.text_answer is not null and not ('text' = any(v_homework.allowed_modes)))
     or (new.audio_url is not null and not ('audio' = any(v_homework.allowed_modes)))
     or (new.video_url is not null and not ('video' = any(v_homework.allowed_modes))) then
    raise exception 'mode_not_allowed';
  end if;

  select exists (
    select 1 from public.homework_resubmit_grants
    where homework_id = new.homework_id and student_id = new.student_id
  ) into v_has_grant;

  if v_has_grant then
    delete from public.homework_resubmit_grants
      where homework_id = new.homework_id and student_id = new.student_id;
    return new;
  end if;

  if now() > v_homework.due_date then
    raise exception 'past_due';
  end if;

  if tg_op = 'UPDATE' and exists (select 1 from public.homework_grades where submission_id = new.id) then
    raise exception 'already_graded';
  end if;

  return new;
end;
$$;

create or replace function public.notify_homework_submitted()
returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_student text;
  v_title text;
  v_teacher uuid;
begin
  if current_setting('app.clearing_media', true) = 'on' then
    return new;
  end if;

  select name into v_student from public.profiles where id = new.student_id;
  select h.title, h.teacher_id into v_title, v_teacher from public.homework h where h.id = new.homework_id;
  if v_teacher is null then
    return new;
  end if;
  insert into public.notifications (user_id, kind, title, body, link, actor_id)
  values (
    v_teacher,
    'submission',
    coalesce(v_student, 'A student') || case when tg_op = 'UPDATE' then ' resubmitted homework' else ' submitted homework' end,
    v_title,
    '/teacher/homework',
    new.student_id
  );
  return new;
end;
$$;

-- Returns the storage paths it cleared, so the caller can delete the files.
-- Only the homework's teacher (or an admin), and only once it's graded.
create or replace function public.clear_submission_media(p_submission_id uuid)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_video text;
  v_audio text;
begin
  select s.video_url, s.audio_url into v_video, v_audio
  from public.homework_submissions s
  join public.homework h on h.id = s.homework_id
  where s.id = p_submission_id
    and (h.teacher_id = auth.uid() or public.is_active_role('admin'))
    and exists (select 1 from public.homework_grades g where g.submission_id = s.id);

  if not found then
    raise exception 'not authorized';
  end if;

  if v_video is null and v_audio is null then
    return jsonb_build_object('video_url', null, 'audio_url', null);
  end if;

  perform set_config('app.clearing_media', 'on', true);
  update public.homework_submissions set video_url = null, audio_url = null where id = p_submission_id;
  perform set_config('app.clearing_media', 'off', true);

  return jsonb_build_object('video_url', v_video, 'audio_url', v_audio);
end;
$$;

revoke execute on function public.clear_submission_media(uuid) from public, anon;
grant execute on function public.clear_submission_media(uuid) to authenticated;
-- Trigger functions stay internal (as in 0048).
revoke execute on function public.enforce_homework_submission_rules() from public, anon, authenticated;
revoke execute on function public.notify_homework_submitted() from public, anon, authenticated;
