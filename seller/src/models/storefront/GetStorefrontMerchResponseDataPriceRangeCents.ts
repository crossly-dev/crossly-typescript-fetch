import { exists, mapValues } from '../../runtime.ts';
export interface GetStorefrontMerchResponseDataPriceRangeCents {
  min: number;
  max: number;
}

export function GetStorefrontMerchResponseDataPriceRangeCentsFromJSON(json: any): GetStorefrontMerchResponseDataPriceRangeCents {
  return GetStorefrontMerchResponseDataPriceRangeCentsFromJSONTyped(json, false);
}

export function GetStorefrontMerchResponseDataPriceRangeCentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontMerchResponseDataPriceRangeCents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'min': json['min'],
    'max': json['max'],
  };
}

export function GetStorefrontMerchResponseDataPriceRangeCentsToJSON(value?: GetStorefrontMerchResponseDataPriceRangeCents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'min': value.min,
    'max': value.max,
  };
}

