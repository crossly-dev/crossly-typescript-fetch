import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPositionResponseLoans {
  id: string;
  status: string;
  aprBps: number;
  closedAt?: Date | null;
  openedAt: Date;
  vaultItemId: string;
  holderAccountId?: string | null;
  positionId: string;
  bookKey: string;
  feesPaidCents: number;
  latePenaltyPaidCents: number;
  lenderUserId: string;
  markCentsAtOpen: number;
  feesAccruedCents: string;
  lenderStorageCents: number;
  recalledAt?: Date | null;
  recallDueAt?: Date | null;
  returnedVaultItemId?: string | null;
  latePenaltyAccruedCents: string;
}

export function GetVaultMarketPositionResponseLoansFromJSON(json: any): GetVaultMarketPositionResponseLoans {
  return GetVaultMarketPositionResponseLoansFromJSONTyped(json, false);
}

export function GetVaultMarketPositionResponseLoansFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPositionResponseLoans {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'aprBps': json['aprBps'],
    'closedAt': !exists(json, 'closedAt') ? undefined : (json['closedAt'] === null ? null : new Date(json['closedAt'])),
    'openedAt': (new Date(json['openedAt'])),
    'vaultItemId': json['vaultItemId'],
    'holderAccountId': !exists(json, 'holderAccountId') ? undefined : json['holderAccountId'],
    'positionId': json['positionId'],
    'bookKey': json['bookKey'],
    'feesPaidCents': json['feesPaidCents'],
    'latePenaltyPaidCents': json['latePenaltyPaidCents'],
    'lenderUserId': json['lenderUserId'],
    'markCentsAtOpen': json['markCentsAtOpen'],
    'feesAccruedCents': json['feesAccruedCents'],
    'lenderStorageCents': json['lenderStorageCents'],
    'recalledAt': !exists(json, 'recalledAt') ? undefined : (json['recalledAt'] === null ? null : new Date(json['recalledAt'])),
    'recallDueAt': !exists(json, 'recallDueAt') ? undefined : (json['recallDueAt'] === null ? null : new Date(json['recallDueAt'])),
    'returnedVaultItemId': !exists(json, 'returnedVaultItemId') ? undefined : json['returnedVaultItemId'],
    'latePenaltyAccruedCents': json['latePenaltyAccruedCents'],
  };
}

export function GetVaultMarketPositionResponseLoansToJSON(value?: GetVaultMarketPositionResponseLoans | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'aprBps': value.aprBps,
    'closedAt': value.closedAt === undefined ? undefined : (value.closedAt === null ? null : value.closedAt.toISOString()),
    'openedAt': (value.openedAt.toISOString()),
    'vaultItemId': value.vaultItemId,
    'holderAccountId': value.holderAccountId,
    'positionId': value.positionId,
    'bookKey': value.bookKey,
    'feesPaidCents': value.feesPaidCents,
    'latePenaltyPaidCents': value.latePenaltyPaidCents,
    'lenderUserId': value.lenderUserId,
    'markCentsAtOpen': value.markCentsAtOpen,
    'feesAccruedCents': value.feesAccruedCents,
    'lenderStorageCents': value.lenderStorageCents,
    'recalledAt': value.recalledAt === undefined ? undefined : (value.recalledAt === null ? null : value.recalledAt.toISOString()),
    'recallDueAt': value.recallDueAt === undefined ? undefined : (value.recallDueAt === null ? null : value.recallDueAt.toISOString()),
    'returnedVaultItemId': value.returnedVaultItemId,
    'latePenaltyAccruedCents': value.latePenaltyAccruedCents,
  };
}

