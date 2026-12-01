import { exists, mapValues } from '../../runtime.ts';
export interface GetStorefrontMerchResponseDataBrands {
  brand: string;
  count: number;
}

export function GetStorefrontMerchResponseDataBrandsFromJSON(json: any): GetStorefrontMerchResponseDataBrands {
  return GetStorefrontMerchResponseDataBrandsFromJSONTyped(json, false);
}

export function GetStorefrontMerchResponseDataBrandsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontMerchResponseDataBrands {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'brand': json['brand'],
    'count': json['count'],
  };
}

export function GetStorefrontMerchResponseDataBrandsToJSON(value?: GetStorefrontMerchResponseDataBrands | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'brand': value.brand,
    'count': value.count,
  };
}

