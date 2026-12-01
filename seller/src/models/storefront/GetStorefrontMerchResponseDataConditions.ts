import { exists, mapValues } from '../../runtime.ts';
export interface GetStorefrontMerchResponseDataConditions {
  condition: string;
  count: number;
}

export function GetStorefrontMerchResponseDataConditionsFromJSON(json: any): GetStorefrontMerchResponseDataConditions {
  return GetStorefrontMerchResponseDataConditionsFromJSONTyped(json, false);
}

export function GetStorefrontMerchResponseDataConditionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontMerchResponseDataConditions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'condition': json['condition'],
    'count': json['count'],
  };
}

export function GetStorefrontMerchResponseDataConditionsToJSON(value?: GetStorefrontMerchResponseDataConditions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'condition': value.condition,
    'count': value.count,
  };
}

