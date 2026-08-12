-- AlterTable: Add missing heroStats column to About
ALTER TABLE "About" ADD COLUMN "heroStats" JSONB;

-- CreateTable: GithubSettings
CREATE TABLE "GithubSettings" (
    "id" TEXT NOT NULL,
    "username" TEXT NOT NULL DEFAULT 'chaklu',
    "repoCount" INTEGER NOT NULL DEFAULT 6,
    "sectionTitle" TEXT NOT NULL DEFAULT 'GitHub Activity',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GithubSettings_pkey" PRIMARY KEY ("id")
);

-- CreateTable: TechStack
CREATE TABLE "TechStack" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TechStack_pkey" PRIMARY KEY ("id")
);

-- CreateTable: Hero
CREATE TABLE "Hero" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "professionalTitle" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "availability" TEXT NOT NULL DEFAULT 'Available for AI & Full-Stack Projects',
    "location" TEXT NOT NULL DEFAULT 'Pakistan',
    "profileImage" TEXT NOT NULL DEFAULT '/images/profile.png',
    "heroStats" JSONB,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Hero_pkey" PRIMARY KEY ("id")
);