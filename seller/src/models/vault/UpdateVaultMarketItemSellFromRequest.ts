import { exists, mapValues } from '../../runtime.ts';
export interface UpdateVaultMarketItemSellFromRequest {
  sellFrom: UpdateVaultMarketItemSellFromRequestSellFromEnum;
}

export enum UpdateVaultMarketItemSellFromRequestSellFromEnum {
  VaultFirst = 'vault_first',
  WarehouseFirst = 'warehouse_first',
  Cheapest = 'cheapest'
}

export function UpdateVaultMarketItemSellFromRequestFromJSON(json: any): UpdateVaultMarketItemSellFromRequest {
  return UpdateVaultMarketItemSellFromRequestFromJSONTyped(json, false);
}

export function UpdateVaultMarketItemSellFromRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketItemSellFromRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sellFrom': json['sellFrom'],
  };
}

export function UpdateVaultMarketItemSellFromRequestToJSON(value?: UpdateVaultMarketItemSellFromRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sellFrom': value.sellFrom,
  };
}

