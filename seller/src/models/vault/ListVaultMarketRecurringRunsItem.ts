import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketRecurringRunsItem {
  dueAt: string;
  createdAt: string;
  id: string;
  userId: string;
  status: string;
  orderId?: string | null;
  reason?: string | null;
  markCents?: number | null;
  limitCents?: number | null;
  filledCents?: number | null;
  scheduleId: string;
  usedBackup: boolean;
}

export function ListVaultMarketRecurringRunsItemFromJSON(json: any): ListVaultMarketRecurringRunsItem {
  return ListVaultMarketRecurringRunsItemFromJSONTyped(json, false);
}

export function ListVaultMarketRecurringRunsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketRecurringRunsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'dueAt': json['dueAt'],
    'createdAt': json['createdAt'],
    'id': json['id'],
    'userId': json['userId'],
    'status': json['status'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'limitCents': !exists(json, 'limitCents') ? undefined : json['limitCents'],
    'filledCents': !exists(json, 'filledCents') ? undefined : json['filledCents'],
    'scheduleId': json['scheduleId'],
    'usedBackup': json['usedBackup'],
  };
}

export function ListVaultMarketRecurringRunsItemToJSON(value?: ListVaultMarketRecurringRunsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'dueAt': value.dueAt,
    'createdAt': value.createdAt,
    'id': value.id,
    'userId': value.userId,
    'status': value.status,
    'orderId': value.orderId,
    'reason': value.reason,
    'markCents': value.markCents,
    'limitCents': value.limitCents,
    'filledCents': value.filledCents,
    'scheduleId': value.scheduleId,
    'usedBackup': value.usedBackup,
  };
}

