import { exists, mapValues } from '../../runtime.ts';
export interface GetShopLimitResponseDataAppSpace {
  appId: string;
  appName: string;
  listings: number;
  valueCents: number;
  /**
   * The app allowance's per-seller listing limit.
   */
  limit: number;
}

export function GetShopLimitResponseDataAppSpaceFromJSON(json: any): GetShopLimitResponseDataAppSpace {
  return GetShopLimitResponseDataAppSpaceFromJSONTyped(json, false);
}

export function GetShopLimitResponseDataAppSpaceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShopLimitResponseDataAppSpace {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'appId': json['appId'],
    'appName': json['appName'],
    'listings': json['listings'],
    'valueCents': json['valueCents'],
    'limit': json['limit'],
  };
}

export function GetShopLimitResponseDataAppSpaceToJSON(value?: GetShopLimitResponseDataAppSpace | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'appId': value.appId,
    'appName': value.appName,
    'listings': value.listings,
    'valueCents': value.valueCents,
    'limit': value.limit,
  };
}

