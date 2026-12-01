import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWholesaleCatalogItemResponseData {
  updated: number;
  missing: Array<string>;
}

export function UpdateWholesaleCatalogItemResponseDataFromJSON(json: any): UpdateWholesaleCatalogItemResponseData {
  return UpdateWholesaleCatalogItemResponseDataFromJSONTyped(json, false);
}

export function UpdateWholesaleCatalogItemResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleCatalogItemResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'updated': json['updated'],
    'missing': json['missing'],
  };
}

export function UpdateWholesaleCatalogItemResponseDataToJSON(value?: UpdateWholesaleCatalogItemResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'updated': value.updated,
    'missing': value.missing,
  };
}

