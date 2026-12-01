import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketSupplyEligibilityItem {
  inventoryItemId: string;
  title?: string | null;
  eligible: boolean;
  reason: any | null;
  code?: string;
}

export function ListVaultMarketSupplyEligibilityItemFromJSON(json: any): ListVaultMarketSupplyEligibilityItem {
  return ListVaultMarketSupplyEligibilityItemFromJSONTyped(json, false);
}

export function ListVaultMarketSupplyEligibilityItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSupplyEligibilityItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inventoryItemId': json['inventoryItemId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'eligible': json['eligible'],
    'reason': json['reason'],
    'code': !exists(json, 'code') ? undefined : json['code'],
  };
}

export function ListVaultMarketSupplyEligibilityItemToJSON(value?: ListVaultMarketSupplyEligibilityItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'inventoryItemId': value.inventoryItemId,
    'title': value.title,
    'eligible': value.eligible,
    'reason': value.reason,
    'code': value.code,
  };
}

