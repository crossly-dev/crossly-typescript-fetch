import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketShareSeryGiftRequest {
  to: string;
  shares: number;
  message?: string | null;
  requestId?: any | null;
}

export function CreateVaultMarketShareSeryGiftRequestFromJSON(json: any): CreateVaultMarketShareSeryGiftRequest {
  return CreateVaultMarketShareSeryGiftRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketShareSeryGiftRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSeryGiftRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'to': json['to'],
    'shares': json['shares'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'requestId': !exists(json, 'requestId') ? undefined : json['requestId'],
  };
}

export function CreateVaultMarketShareSeryGiftRequestToJSON(value?: CreateVaultMarketShareSeryGiftRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'to': value.to,
    'shares': value.shares,
    'message': value.message,
    'requestId': value.requestId,
  };
}

