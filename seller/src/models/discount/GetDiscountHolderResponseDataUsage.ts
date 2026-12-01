import { exists, mapValues } from '../../runtime.ts';
export interface GetDiscountHolderResponseDataUsage {
  uses: number;
  givenCents: number;
}

export function GetDiscountHolderResponseDataUsageFromJSON(json: any): GetDiscountHolderResponseDataUsage {
  return GetDiscountHolderResponseDataUsageFromJSONTyped(json, false);
}

export function GetDiscountHolderResponseDataUsageFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountHolderResponseDataUsage {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'uses': json['uses'],
    'givenCents': json['givenCents'],
  };
}

export function GetDiscountHolderResponseDataUsageToJSON(value?: GetDiscountHolderResponseDataUsage | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'uses': value.uses,
    'givenCents': value.givenCents,
  };
}

