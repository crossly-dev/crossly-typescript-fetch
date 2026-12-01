import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketLoansItem {
  id: string;
  bookKey: string;
  status: string;
  aprBps: number;
  markCentsAtOpen: number;
  feesAccruedCents: string;
  feesPaidCents: number;
  recallDueAt?: Date | null;
  openedAt: Date;
  closedAt?: Date | null;
  returnedVaultItemId?: string | null;
}

export function ListVaultMarketLoansItemFromJSON(json: any): ListVaultMarketLoansItem {
  return ListVaultMarketLoansItemFromJSONTyped(json, false);
}

export function ListVaultMarketLoansItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketLoansItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'bookKey': json['bookKey'],
    'status': json['status'],
    'aprBps': json['aprBps'],
    'markCentsAtOpen': json['markCentsAtOpen'],
    'feesAccruedCents': json['feesAccruedCents'],
    'feesPaidCents': json['feesPaidCents'],
    'recallDueAt': !exists(json, 'recallDueAt') ? undefined : (json['recallDueAt'] === null ? null : new Date(json['recallDueAt'])),
    'openedAt': (new Date(json['openedAt'])),
    'closedAt': !exists(json, 'closedAt') ? undefined : (json['closedAt'] === null ? null : new Date(json['closedAt'])),
    'returnedVaultItemId': !exists(json, 'returnedVaultItemId') ? undefined : json['returnedVaultItemId'],
  };
}

export function ListVaultMarketLoansItemToJSON(value?: ListVaultMarketLoansItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'bookKey': value.bookKey,
    'status': value.status,
    'aprBps': value.aprBps,
    'markCentsAtOpen': value.markCentsAtOpen,
    'feesAccruedCents': value.feesAccruedCents,
    'feesPaidCents': value.feesPaidCents,
    'recallDueAt': value.recallDueAt === undefined ? undefined : (value.recallDueAt === null ? null : value.recallDueAt.toISOString()),
    'openedAt': (value.openedAt.toISOString()),
    'closedAt': value.closedAt === undefined ? undefined : (value.closedAt === null ? null : value.closedAt.toISOString()),
    'returnedVaultItemId': value.returnedVaultItemId,
  };
}

