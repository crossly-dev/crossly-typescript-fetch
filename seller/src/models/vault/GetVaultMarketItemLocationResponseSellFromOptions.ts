import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketItemLocationResponseSellFromOptions {
  id: GetVaultMarketItemLocationResponseSellFromOptionsIdEnum;
  label: string;
}

export enum GetVaultMarketItemLocationResponseSellFromOptionsIdEnum {
  VaultFirst = 'vault_first',
  WarehouseFirst = 'warehouse_first',
  Cheapest = 'cheapest'
}

export function GetVaultMarketItemLocationResponseSellFromOptionsFromJSON(json: any): GetVaultMarketItemLocationResponseSellFromOptions {
  return GetVaultMarketItemLocationResponseSellFromOptionsFromJSONTyped(json, false);
}

export function GetVaultMarketItemLocationResponseSellFromOptionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketItemLocationResponseSellFromOptions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
  };
}

export function GetVaultMarketItemLocationResponseSellFromOptionsToJSON(value?: GetVaultMarketItemLocationResponseSellFromOptions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
  };
}

