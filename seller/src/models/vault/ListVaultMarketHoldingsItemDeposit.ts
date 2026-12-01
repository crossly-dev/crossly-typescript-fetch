import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketHoldingsItemDeposit {
  id: string;
  status: string;
  autoListBps?: number | null;
  lendWhenIdle: boolean;
  batchId?: string | null;
  setupNote?: string | null;
  inventoryItemId?: string | null;
}

export function ListVaultMarketHoldingsItemDepositFromJSON(json: any): ListVaultMarketHoldingsItemDeposit {
  return ListVaultMarketHoldingsItemDepositFromJSONTyped(json, false);
}

export function ListVaultMarketHoldingsItemDepositFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketHoldingsItemDeposit {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'autoListBps': !exists(json, 'autoListBps') ? undefined : json['autoListBps'],
    'lendWhenIdle': json['lendWhenIdle'],
    'batchId': !exists(json, 'batchId') ? undefined : json['batchId'],
    'setupNote': !exists(json, 'setupNote') ? undefined : json['setupNote'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
  };
}

export function ListVaultMarketHoldingsItemDepositToJSON(value?: ListVaultMarketHoldingsItemDeposit | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'autoListBps': value.autoListBps,
    'lendWhenIdle': value.lendWhenIdle,
    'batchId': value.batchId,
    'setupNote': value.setupNote,
    'inventoryItemId': value.inventoryItemId,
  };
}

