import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketItemLocationResponseSellFromOptions,
  GetVaultMarketItemLocationResponseSellFromOptionsFromJSON,
  GetVaultMarketItemLocationResponseSellFromOptionsFromJSONTyped,
  GetVaultMarketItemLocationResponseSellFromOptionsToJSON,
} from './GetVaultMarketItemLocationResponseSellFromOptions.ts';

export interface GetVaultMarketItemLocationResponseSellFrom {
  item?: GetVaultMarketItemLocationResponseSellFromItemEnum;
  sellerDefault: GetVaultMarketItemLocationResponseSellFromSellerDefaultEnum;
  effective: GetVaultMarketItemLocationResponseSellFromEffectiveEnum;
  applies: boolean;
  options: Array<GetVaultMarketItemLocationResponseSellFromOptions>;
}

export enum GetVaultMarketItemLocationResponseSellFromItemEnum {
  VaultFirst = 'vault_first',
  WarehouseFirst = 'warehouse_first',
  Cheapest = 'cheapest'
}/**
*/
export enum GetVaultMarketItemLocationResponseSellFromSellerDefaultEnum {
  VaultFirst = 'vault_first',
  WarehouseFirst = 'warehouse_first',
  Cheapest = 'cheapest'
}/**
*/
export enum GetVaultMarketItemLocationResponseSellFromEffectiveEnum {
  VaultFirst = 'vault_first',
  WarehouseFirst = 'warehouse_first',
  Cheapest = 'cheapest'
}

export function GetVaultMarketItemLocationResponseSellFromFromJSON(json: any): GetVaultMarketItemLocationResponseSellFrom {
  return GetVaultMarketItemLocationResponseSellFromFromJSONTyped(json, false);
}

export function GetVaultMarketItemLocationResponseSellFromFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketItemLocationResponseSellFrom {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'item': !exists(json, 'item') ? undefined : json['item'],
    'sellerDefault': json['sellerDefault'],
    'effective': json['effective'],
    'applies': json['applies'],
    'options': ((json['options'] as Array<any>).map(GetVaultMarketItemLocationResponseSellFromOptionsFromJSON)),
  };
}

export function GetVaultMarketItemLocationResponseSellFromToJSON(value?: GetVaultMarketItemLocationResponseSellFrom | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'item': value.item,
    'sellerDefault': value.sellerDefault,
    'effective': value.effective,
    'applies': value.applies,
    'options': ((value.options as Array<any>).map(GetVaultMarketItemLocationResponseSellFromOptionsToJSON)),
  };
}

