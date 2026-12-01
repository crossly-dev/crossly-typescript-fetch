import { exists, mapValues } from '../../runtime.ts';
export interface UpdateStorefrontTradeSiteDraftRequest {
  design: any | null;
}

export function UpdateStorefrontTradeSiteDraftRequestFromJSON(json: any): UpdateStorefrontTradeSiteDraftRequest {
  return UpdateStorefrontTradeSiteDraftRequestFromJSONTyped(json, false);
}

export function UpdateStorefrontTradeSiteDraftRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontTradeSiteDraftRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'design': json['design'],
  };
}

export function UpdateStorefrontTradeSiteDraftRequestToJSON(value?: UpdateStorefrontTradeSiteDraftRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'design': value.design,
  };
}

