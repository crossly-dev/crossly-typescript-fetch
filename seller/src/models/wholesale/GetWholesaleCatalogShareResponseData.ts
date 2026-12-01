import { exists, mapValues } from '../../runtime.ts';
export interface GetWholesaleCatalogShareResponseData {
  catalogId: string;
  /**
   * Null until the seller has a shop username (the buyer page needs one).
   */
  url?: string | null;
}

export function GetWholesaleCatalogShareResponseDataFromJSON(json: any): GetWholesaleCatalogShareResponseData {
  return GetWholesaleCatalogShareResponseDataFromJSONTyped(json, false);
}

export function GetWholesaleCatalogShareResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleCatalogShareResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'catalogId': json['catalogId'],
    'url': !exists(json, 'url') ? undefined : json['url'],
  };
}

export function GetWholesaleCatalogShareResponseDataToJSON(value?: GetWholesaleCatalogShareResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'catalogId': value.catalogId,
    'url': value.url,
  };
}

