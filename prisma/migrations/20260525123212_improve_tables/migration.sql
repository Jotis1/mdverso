-- DropForeignKey
ALTER TABLE "Post" DROP CONSTRAINT "Post_folderId_fkey";

-- AlterTable
ALTER TABLE "Post" ALTER COLUMN "folderId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Post" ADD CONSTRAINT "Post_folderId_fkey" FOREIGN KEY ("folderId") REFERENCES "Folder"("id") ON DELETE SET NULL ON UPDATE CASCADE;
