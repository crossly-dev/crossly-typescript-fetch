import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketRateResponseItems,
  GetVaultMarketRateResponseItemsFromJSON,
  GetVaultMarketRateResponseItemsFromJSONTyped,
  GetVaultMarketRateResponseItemsToJSON,
} from './GetVaultMarketRateResponseItems.ts';
import {
  GetVaultMarketRateResponsePool,
  GetVaultMarketRateResponsePoolFromJSON,
  GetVaultMarketRateResponsePoolFromJSONTyped,
  GetVaultMarketRateResponsePoolToJSON,
} from './GetVaultMarketRateResponsePool.ts';

export interface GetVaultMarketRateResponse {
  bookKey: string;
  items: Array<GetVaultMarketRateResponseItems>;
  pool: Array<GetVaultMarketRateResponsePool>;
}

export function GetVaultMarketRateResponseFromJSON(json: any): GetVaultMarketRateResponse {
  return GetVaultMarketRateResponseFromJSONTyped(json, false);
}

export function GetVaultMarketRateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'items': ((json['items'] as Array<any>).map(GetVaultMarketRateResponseItemsFromJSON)),
    'pool': ((json['pool'] as Array<any>).map(GetVaultMarketRateResponsePoolFromJSON)),
  };
}

export function GetVaultMarketRateResponseToJSON(value?: GetVaultMarketRateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'items': ((value.items as Array<any>).map(GetVaultMarketRateResponseItemsToJSON)),
    'pool': ((value.pool as Array<any>).map(GetVaultMarketRateResponsePoolToJSON)),
  };
}

