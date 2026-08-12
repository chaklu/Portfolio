-- AlterTable: Make the full About Me section editable from the admin panel
ALTER TABLE "About" ADD COLUMN "eyebrow" TEXT NOT NULL DEFAULT 'About Me';
ALTER TABLE "About" ADD COLUMN "sectionTitle" TEXT NOT NULL DEFAULT 'Building digital experiences that actually work.';
ALTER TABLE "About" ADD COLUMN "secondParagraph" TEXT NOT NULL DEFAULT 'I specialize in translating business goals into resilient product systems: responsive interfaces, API design, databases, integrations, and deployment workflows that are ready for real users.';