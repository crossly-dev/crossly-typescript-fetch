import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerPreferenceResponseDataBrands {
  brand: string;
  looks: number;
}

export function GetBuyerPreferenceResponseDataBrandsFromJSON(json: any): GetBuyerPreferenceResponseDataBrands {
  return GetBuyerPreferenceResponseDataBrandsFromJSONTyped(json, false);
}

export function GetBuyerPreferenceResponseDataBrandsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPreferenceResponseDataBrands {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'brand': json['brand'],
    'looks': json['looks'],
  };
}

export function GetBuyerPreferenceResponseDataBrandsToJSON(value?: GetBuyerPreferenceResponseDataBrands | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'brand': value.brand,
    'looks': value.looks,
  };
}

