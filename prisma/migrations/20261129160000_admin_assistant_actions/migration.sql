-- ADMIN-AI2 — actions prepared by the admin assistant, executed after confirmation.

-- CreateTable
CREATE TABLE "AdminAssistantAction" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "input" JSONB NOT NULL,
    "preview" JSONB NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "result" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "decidedAt" TIMESTAMP(3),

    CONSTRAINT "AdminAssistantAction_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "AdminAssistantAction_userId_createdAt_idx" ON "AdminAssistantAction"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "AdminAssistantAction_status_idx" ON "AdminAssistantAction"("status");
