import { exists, mapValues } from '../../runtime.ts';
export interface CreateShopLimitRequestRequest {
  listings?: number | null;
  valueCents?: number | null;
  reason: string;
}

export function CreateShopLimitRequestRequestFromJSON(json: any): CreateShopLimitRequestRequest {
  return CreateShopLimitRequestRequestFromJSONTyped(json, false);
}

export function CreateShopLimitRequestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateShopLimitRequestRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listings': !exists(json, 'listings') ? undefined : json['listings'],
    'valueCents': !exists(json, 'valueCents') ? undefined : json['valueCents'],
    'reason': json['reason'],
  };
}

export function CreateShopLimitRequestRequestToJSON(value?: CreateShopLimitRequestRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listings': value.listings,
    'valueCents': value.valueCents,
    'reason': value.reason,
  };
}

