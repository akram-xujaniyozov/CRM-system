/*
  Warnings:

  - You are about to drop the column `content` on the `task_comments` table. All the data in the column will be lost.
  - Added the required column `comment` to the `task_comments` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "task_comments"
RENAME COLUMN "content" TO "comment";

ALTER TABLE "task_comments"
ALTER COLUMN "comment" TYPE VARCHAR(2000);
