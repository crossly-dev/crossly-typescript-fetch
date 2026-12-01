import { exists, mapValues } from '../../runtime.ts';
export interface DeleteWholesaleCatalogAccessResponseData {
  grantId: string;
  revoked: boolean;
}

export function DeleteWholesaleCatalogAccessResponseDataFromJSON(json: any): DeleteWholesaleCatalogAccessResponseData {
  return DeleteWholesaleCatalogAccessResponseDataFromJSONTyped(json, false);
}

export function DeleteWholesaleCatalogAccessResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWholesaleCatalogAccessResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'grantId': json['grantId'],
    'revoked': json['revoked'],
  };
}

export function DeleteWholesaleCatalogAccessResponseDataToJSON(value?: DeleteWholesaleCatalogAccessResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'grantId': value.grantId,
    'revoked': value.revoked,
  };
}

