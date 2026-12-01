import { exists, mapValues } from '../../runtime.ts';
export interface GetBrandResponse {
  brands: Array<string>;
}

export function GetBrandResponseFromJSON(json: any): GetBrandResponse {
  return GetBrandResponseFromJSONTyped(json, false);
}

export function GetBrandResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'brands': json['brands'],
  };
}

export function GetBrandResponseToJSON(value?: GetBrandResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'brands': value.brands,
  };
}

