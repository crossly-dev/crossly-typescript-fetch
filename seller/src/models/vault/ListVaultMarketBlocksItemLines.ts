import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketBlocksItemLines {
  subaccountId: string;
  accountId: string;
  lead: boolean;
  plannedQuantity: number;
  allocatedQuantity?: number | null;
  avgPriceCents?: number | null;
  cashCents?: number | null;
  status: string;
  error?: string | null;
  allocatedAt?: string | null;
}

export function ListVaultMarketBlocksItemLinesFromJSON(json: any): ListVaultMarketBlocksItemLines {
  return ListVaultMarketBlocksItemLinesFromJSONTyped(json, false);
}

export function ListVaultMarketBlocksItemLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketBlocksItemLines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subaccountId': json['subaccountId'],
    'accountId': json['accountId'],
    'lead': json['lead'],
    'plannedQuantity': json['plannedQuantity'],
    'allocatedQuantity': !exists(json, 'allocatedQuantity') ? undefined : json['allocatedQuantity'],
    'avgPriceCents': !exists(json, 'avgPriceCents') ? undefined : json['avgPriceCents'],
    'cashCents': !exists(json, 'cashCents') ? undefined : json['cashCents'],
    'status': json['status'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'allocatedAt': !exists(json, 'allocatedAt') ? undefined : json['allocatedAt'],
  };
}

export function ListVaultMarketBlocksItemLinesToJSON(value?: ListVaultMarketBlocksItemLines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subaccountId': value.subaccountId,
    'accountId': value.accountId,
    'lead': value.lead,
    'plannedQuantity': value.plannedQuantity,
    'allocatedQuantity': value.allocatedQuantity,
    'avgPriceCents': value.avgPriceCents,
    'cashCents': value.cashCents,
    'status': value.status,
    'error': value.error,
    'allocatedAt': value.allocatedAt,
  };
}

