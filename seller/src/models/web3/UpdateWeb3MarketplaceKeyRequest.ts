import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWeb3MarketplaceKeyRequest {
  apiKey: string;
}

export function UpdateWeb3MarketplaceKeyRequestFromJSON(json: any): UpdateWeb3MarketplaceKeyRequest {
  return UpdateWeb3MarketplaceKeyRequestFromJSONTyped(json, false);
}

export function UpdateWeb3MarketplaceKeyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWeb3MarketplaceKeyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'apiKey': json['apiKey'],
  };
}

export function UpdateWeb3MarketplaceKeyRequestToJSON(value?: UpdateWeb3MarketplaceKeyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'apiKey': value.apiKey,
  };
}

