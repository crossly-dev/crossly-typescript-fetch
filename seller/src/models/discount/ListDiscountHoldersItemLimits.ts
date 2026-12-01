import { exists, mapValues } from '../../runtime.ts';
export interface ListDiscountHoldersItemLimits {
  perBuyerUses?: number | null;
  totalUses?: number | null;
  budgetCents?: number | null;
}

export function ListDiscountHoldersItemLimitsFromJSON(json: any): ListDiscountHoldersItemLimits {
  return ListDiscountHoldersItemLimitsFromJSONTyped(json, false);
}

export function ListDiscountHoldersItemLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountHoldersItemLimits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'perBuyerUses': !exists(json, 'perBuyerUses') ? undefined : json['perBuyerUses'],
    'totalUses': !exists(json, 'totalUses') ? undefined : json['totalUses'],
    'budgetCents': !exists(json, 'budgetCents') ? undefined : json['budgetCents'],
  };
}

export function ListDiscountHoldersItemLimitsToJSON(value?: ListDiscountHoldersItemLimits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'perBuyerUses': value.perBuyerUses,
    'totalUses': value.totalUses,
    'budgetCents': value.budgetCents,
  };
}

