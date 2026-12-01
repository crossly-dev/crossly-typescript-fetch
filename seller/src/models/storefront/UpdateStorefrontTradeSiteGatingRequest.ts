import { exists, mapValues } from '../../runtime.ts';
export interface UpdateStorefrontTradeSiteGatingRequest {
  gating: UpdateStorefrontTradeSiteGatingRequestGatingEnum;
}

export enum UpdateStorefrontTradeSiteGatingRequestGatingEnum {
  Public = 'public',
  ApprovedOnly = 'approved_only',
  PricesPrivate = 'prices_private'
}

export function UpdateStorefrontTradeSiteGatingRequestFromJSON(json: any): UpdateStorefrontTradeSiteGatingRequest {
  return UpdateStorefrontTradeSiteGatingRequestFromJSONTyped(json, false);
}

export function UpdateStorefrontTradeSiteGatingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontTradeSiteGatingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'gating': json['gating'],
  };
}

export function UpdateStorefrontTradeSiteGatingRequestToJSON(value?: UpdateStorefrontTradeSiteGatingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'gating': value.gating,
  };
}

