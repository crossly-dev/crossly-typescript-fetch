import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketSupplyDeclaredValuesItem {
  inventoryItemId: string;
}

export function ListVaultMarketSupplyDeclaredValuesItemFromJSON(json: any): ListVaultMarketSupplyDeclaredValuesItem {
  return ListVaultMarketSupplyDeclaredValuesItemFromJSONTyped(json, false);
}

export function ListVaultMarketSupplyDeclaredValuesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSupplyDeclaredValuesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inventoryItemId': json['inventoryItemId'],
  };
}

export function ListVaultMarketSupplyDeclaredValuesItemToJSON(value?: ListVaultMarketSupplyDeclaredValuesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'inventoryItemId': value.inventoryItemId,
  };
}

