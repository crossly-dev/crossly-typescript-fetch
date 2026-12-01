import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCatalogFxResponse {
  base: string;
  /**
   * ECB publication date (YYYY-MM-DD) of the newest row, null when the table is empty.
   */
  asOf?: string | null;
  /**
   * Units of currency per 1 USD, upper-case keys; USD itself is omitted.
   */
  rates: { [key: string]: any; };
}

export function GetBuyerCatalogFxResponseFromJSON(json: any): GetBuyerCatalogFxResponse {
  return GetBuyerCatalogFxResponseFromJSONTyped(json, false);
}

export function GetBuyerCatalogFxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogFxResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'base': json['base'],
    'asOf': !exists(json, 'asOf') ? undefined : json['asOf'],
    'rates': json['rates'],
  };
}

export function GetBuyerCatalogFxResponseToJSON(value?: GetBuyerCatalogFxResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'base': value.base,
    'asOf': value.asOf,
    'rates': value.rates,
  };
}

