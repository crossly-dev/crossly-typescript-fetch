import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketSharePaperSerySubscribeRequest {
  shares: number;
}

export function CreateVaultMarketSharePaperSerySubscribeRequestFromJSON(json: any): CreateVaultMarketSharePaperSerySubscribeRequest {
  return CreateVaultMarketSharePaperSerySubscribeRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketSharePaperSerySubscribeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSharePaperSerySubscribeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shares': json['shares'],
  };
}

export function CreateVaultMarketSharePaperSerySubscribeRequestToJSON(value?: CreateVaultMarketSharePaperSerySubscribeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shares': value.shares,
  };
}

