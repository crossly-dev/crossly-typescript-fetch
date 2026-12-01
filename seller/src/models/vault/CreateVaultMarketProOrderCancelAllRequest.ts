import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketProOrderCancelAllRequest {
  bookKey?: string;
}

export function CreateVaultMarketProOrderCancelAllRequestFromJSON(json: any): CreateVaultMarketProOrderCancelAllRequest {
  return CreateVaultMarketProOrderCancelAllRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketProOrderCancelAllRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketProOrderCancelAllRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': !exists(json, 'bookKey') ? undefined : json['bookKey'],
  };
}

export function CreateVaultMarketProOrderCancelAllRequestToJSON(value?: CreateVaultMarketProOrderCancelAllRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
  };
}

