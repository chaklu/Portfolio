-- AlterTable: Store which repos should be shown on the landing page
ALTER TABLE "GithubSettings" ADD COLUMN "selectedRepos" JSONB;