-- Règles de gestion du MCD que Prisma ne sait pas exprimer dans schema.prisma.
-- Migration écrite à la main : pnpm prisma migrate dev --create-only --name regles_de_gestion

-- MoodEntry : humeur, motivation et sommeil notés de 0 à 10
ALTER TABLE `mood_entries`
  ADD CONSTRAINT `mood_entries_scores_range`
  CHECK (`mood` BETWEEN 0 AND 10 AND `motivation` BETWEEN 0 AND 10 AND `sleep` BETWEEN 0 AND 10);

-- Task : une tâche hors projet a obligatoirement une échéance
ALTER TABLE `tasks`
  ADD CONSTRAINT `tasks_project_or_due_date`
  CHECK (`project_id` IS NOT NULL OR `due_date` IS NOT NULL);

-- JournalEntry : tags est toujours une liste JSON
ALTER TABLE `journal_entries`
  ADD CONSTRAINT `journal_entries_tags_array`
  CHECK (JSON_TYPE(`tags`) = 'ARRAY');
