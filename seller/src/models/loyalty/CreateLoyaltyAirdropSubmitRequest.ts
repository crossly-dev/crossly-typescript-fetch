import { exists, mapValues } from '../../runtime.ts';
export interface CreateLoyaltyAirdropSubmitRequest {
  txHash?: string;
  signatures?: Array<string>;
}

export function CreateLoyaltyAirdropSubmitRequestFromJSON(json: any): CreateLoyaltyAirdropSubmitRequest {
  return CreateLoyaltyAirdropSubmitRequestFromJSONTyped(json, false);
}

export function CreateLoyaltyAirdropSubmitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyAirdropSubmitRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'txHash': !exists(json, 'txHash') ? undefined : json['txHash'],
    'signatures': !exists(json, 'signatures') ? undefined : json['signatures'],
  };
}

export function CreateLoyaltyAirdropSubmitRequestToJSON(value?: CreateLoyaltyAirdropSubmitRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'txHash': value.txHash,
    'signatures': value.signatures,
  };
}

