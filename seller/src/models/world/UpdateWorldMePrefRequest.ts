import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldMePrefRequest {
  shareWalletAddress: boolean;
}

export function UpdateWorldMePrefRequestFromJSON(json: any): UpdateWorldMePrefRequest {
  return UpdateWorldMePrefRequestFromJSONTyped(json, false);
}

export function UpdateWorldMePrefRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldMePrefRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shareWalletAddress': json['shareWalletAddress'],
  };
}

export function UpdateWorldMePrefRequestToJSON(value?: UpdateWorldMePrefRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shareWalletAddress': value.shareWalletAddress,
  };
}

