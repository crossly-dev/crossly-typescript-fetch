import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontTradeSiteResolveRequest {
  source: any | null;
}

export function CreateStorefrontTradeSiteResolveRequestFromJSON(json: any): CreateStorefrontTradeSiteResolveRequest {
  return CreateStorefrontTradeSiteResolveRequestFromJSONTyped(json, false);
}

export function CreateStorefrontTradeSiteResolveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontTradeSiteResolveRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'source': json['source'],
  };
}

export function CreateStorefrontTradeSiteResolveRequestToJSON(value?: CreateStorefrontTradeSiteResolveRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'source': value.source,
  };
}

