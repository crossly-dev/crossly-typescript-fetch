import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleCatalogItemResponseData {
  added: number;
  updated: number;
}

export function CreateWholesaleCatalogItemResponseDataFromJSON(json: any): CreateWholesaleCatalogItemResponseData {
  return CreateWholesaleCatalogItemResponseDataFromJSONTyped(json, false);
}

export function CreateWholesaleCatalogItemResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleCatalogItemResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'added': json['added'],
    'updated': json['updated'],
  };
}

export function CreateWholesaleCatalogItemResponseDataToJSON(value?: CreateWholesaleCatalogItemResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'added': value.added,
    'updated': value.updated,
  };
}

