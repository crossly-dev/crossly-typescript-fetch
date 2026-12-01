import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketDcmUnlinkRequest {
  subaccountId?: string;
}

export function CreateVaultMarketDcmUnlinkRequestFromJSON(json: any): CreateVaultMarketDcmUnlinkRequest {
  return CreateVaultMarketDcmUnlinkRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketDcmUnlinkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketDcmUnlinkRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subaccountId': !exists(json, 'subaccountId') ? undefined : json['subaccountId'],
  };
}

export function CreateVaultMarketDcmUnlinkRequestToJSON(value?: CreateVaultMarketDcmUnlinkRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subaccountId': value.subaccountId,
  };
}

