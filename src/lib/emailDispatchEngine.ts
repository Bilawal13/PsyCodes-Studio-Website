/**
 * Pure TypeScript state machine mirroring the server-side atomic email dispatch
 * & finalization hardening logic in `supabase/functions/_shared/inquiryEmailDispatcher.ts`.
 * Enables deterministic unit/integration testing of every concurrency, crash-recovery,
 * idempotency retention, and finalization-failure path.
 */

export type RecipientKind = 'studio' | 'client';
export type ClaimState = 'claimed' | 'already_sent' | 'in_progress' | 'manual_review_required';
export type DispatchOutcomeStatus =
  | 'sent'
  | 'in_progress'
  | 'failed'
  | 'uncertain'
  | 'manual_review_required';

export interface ClaimResult {
  state: ClaimState;
  idempotencyKey: string;
}

export interface ProviderSendResult {
  outcome: 'sent' | 'failed' | 'uncertain';
  messageId?: string;
  requiresDomainVerification?: boolean;
  error?: string;
}

export interface DispatchDependencies {
  claim: (inquiryId: string, kind: RecipientKind) => Promise<ClaimResult | { error: string }>;
  sendProvider: (
    kind: RecipientKind,
    idempotencyKey: string
  ) => Promise<ProviderSendResult>;
  finalize: (
    inquiryId: string,
    kind: RecipientKind,
    status: 'sent' | 'failed' | 'uncertain',
    providerMessageId?: string,
    error?: string
  ) => Promise<boolean>;
  maxFinalizeAttempts?: number;
}

export interface RecipientDispatchResult {
  status: DispatchOutcomeStatus;
  alreadySent: boolean;
  idempotencyKey?: string;
  providerMessageId?: string;
  finalizationFailed?: boolean;
  finalizeAttempts: number;
  error?: string;
}

export async function executeRecipientDispatch(
  inquiryId: string,
  kind: RecipientKind,
  deps: DispatchDependencies
): Promise<RecipientDispatchResult> {
  const maxFinalize = deps.maxFinalizeAttempts ?? 3;
  const claim = await deps.claim(inquiryId, kind);

  if ('error' in claim) {
    return {
      status: 'failed',
      alreadySent: false,
      finalizeAttempts: 0,
      error: claim.error,
    };
  }

  if (claim.state === 'already_sent') {
    return {
      status: 'sent',
      alreadySent: true,
      idempotencyKey: claim.idempotencyKey,
      finalizeAttempts: 0,
    };
  }

  if (claim.state === 'in_progress') {
    return {
      status: 'in_progress',
      alreadySent: false,
      idempotencyKey: claim.idempotencyKey,
      finalizeAttempts: 0,
      error: `${kind} email dispatch is currently in progress.`,
    };
  }

  if (claim.state === 'manual_review_required') {
    return {
      status: 'manual_review_required',
      alreadySent: false,
      idempotencyKey: claim.idempotencyKey,
      finalizeAttempts: 0,
      error: `${kind} email idempotency window expired after uncertain delivery; manual review required.`,
    };
  }

  let sendRes: ProviderSendResult;
  try {
    sendRes = await deps.sendProvider(kind, claim.idempotencyKey);
  } catch {
    // Network/timeout exception: never assume provider did not send
    sendRes = {
      outcome: 'uncertain',
      error: 'Provider request timed out or failed; delivery outcome uncertain.',
    };
  }

  let finalized = false;
  let attempts = 0;
  for (let i = 1; i <= maxFinalize; i++) {
    attempts = i;
    try {
      const ok = await deps.finalize(
        inquiryId,
        kind,
        sendRes.outcome,
        sendRes.messageId,
        sendRes.error
      );
      if (ok) {
        finalized = true;
        break;
      }
    } catch {
      // retry
    }
  }

  if (!finalized) {
    return {
      status: 'uncertain',
      alreadySent: false,
      idempotencyKey: claim.idempotencyKey,
      providerMessageId: sendRes.messageId,
      finalizationFailed: true,
      finalizeAttempts: attempts,
      error:
        sendRes.outcome === 'sent'
          ? 'Email accepted by provider, but database finalization failed.'
          : sendRes.error || 'Dispatch failed and finalization could not be recorded.',
    };
  }

  return {
    status: sendRes.outcome,
    alreadySent: false,
    idempotencyKey: claim.idempotencyKey,
    providerMessageId: sendRes.messageId,
    finalizeAttempts: attempts,
    error: sendRes.error,
  };
}
