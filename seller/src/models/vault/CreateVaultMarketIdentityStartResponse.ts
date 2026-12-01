import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketIdentityStartResponse {
  alreadyVerified?: boolean;
  url?: string | null;
  clientSecret?: string | null;
}

export function CreateVaultMarketIdentityStartResponseFromJSON(json: any): CreateVaultMarketIdentityStartResponse {
  return CreateVaultMarketIdentityStartResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketIdentityStartResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketIdentityStartResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'alreadyVerified': !exists(json, 'alreadyVerified') ? undefined : json['alreadyVerified'],
    'url': !exists(json, 'url') ? undefined : json['url'],
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
  };
}

export function CreateVaultMarketIdentityStartResponseToJSON(value?: CreateVaultMarketIdentityStartResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'alreadyVerified': value.alreadyVerified,
    'url': value.url,
    'clientSecret': value.clientSecret,
  };
}

