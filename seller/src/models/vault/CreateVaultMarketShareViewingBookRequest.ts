import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketShareViewingBookRequest {
  guests?: number | null;
}

export function CreateVaultMarketShareViewingBookRequestFromJSON(json: any): CreateVaultMarketShareViewingBookRequest {
  return CreateVaultMarketShareViewingBookRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketShareViewingBookRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareViewingBookRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'guests': !exists(json, 'guests') ? undefined : json['guests'],
  };
}

export function CreateVaultMarketShareViewingBookRequestToJSON(value?: CreateVaultMarketShareViewingBookRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'guests': value.guests,
  };
}

