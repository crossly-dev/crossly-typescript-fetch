import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerWholesaleCatalogApplyResponseDataCatalog {
  id: string;
  name: string;
}

export function GetBuyerWholesaleCatalogApplyResponseDataCatalogFromJSON(json: any): GetBuyerWholesaleCatalogApplyResponseDataCatalog {
  return GetBuyerWholesaleCatalogApplyResponseDataCatalogFromJSONTyped(json, false);
}

export function GetBuyerWholesaleCatalogApplyResponseDataCatalogFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleCatalogApplyResponseDataCatalog {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
  };
}

export function GetBuyerWholesaleCatalogApplyResponseDataCatalogToJSON(value?: GetBuyerWholesaleCatalogApplyResponseDataCatalog | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
  };
}

