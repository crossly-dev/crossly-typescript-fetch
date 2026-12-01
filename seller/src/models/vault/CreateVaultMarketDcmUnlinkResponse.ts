import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketDcmUnlinkResponse {
  linked: boolean;
}

export function CreateVaultMarketDcmUnlinkResponseFromJSON(json: any): CreateVaultMarketDcmUnlinkResponse {
  return CreateVaultMarketDcmUnlinkResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketDcmUnlinkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketDcmUnlinkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'linked': json['linked'],
  };
}

export function CreateVaultMarketDcmUnlinkResponseToJSON(value?: CreateVaultMarketDcmUnlinkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'linked': value.linked,
  };
}

