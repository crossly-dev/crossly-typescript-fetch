import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketShareSerySubscribeRequest {
  shares: number;
  requestId?: any | null;
  jointVaultId?: any | null;
}

export function CreateVaultMarketShareSerySubscribeRequestFromJSON(json: any): CreateVaultMarketShareSerySubscribeRequest {
  return CreateVaultMarketShareSerySubscribeRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketShareSerySubscribeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSerySubscribeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shares': json['shares'],
    'requestId': !exists(json, 'requestId') ? undefined : json['requestId'],
    'jointVaultId': !exists(json, 'jointVaultId') ? undefined : json['jointVaultId'],
  };
}

export function CreateVaultMarketShareSerySubscribeRequestToJSON(value?: CreateVaultMarketShareSerySubscribeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shares': value.shares,
    'requestId': value.requestId,
    'jointVaultId': value.jointVaultId,
  };
}

