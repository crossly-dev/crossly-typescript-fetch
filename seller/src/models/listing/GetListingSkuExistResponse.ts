import { exists, mapValues } from '../../runtime.ts';
export interface GetListingSkuExistResponse {
  _exists: boolean;
}

export function GetListingSkuExistResponseFromJSON(json: any): GetListingSkuExistResponse {
  return GetListingSkuExistResponseFromJSONTyped(json, false);
}

export function GetListingSkuExistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingSkuExistResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    '_exists': json['exists'],
  };
}

export function GetListingSkuExistResponseToJSON(value?: GetListingSkuExistResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'exists': value._exists,
  };
}

