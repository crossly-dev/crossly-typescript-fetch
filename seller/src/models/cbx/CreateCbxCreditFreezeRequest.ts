import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxCreditFreezeRequest {
  sellerUserId: string;
  reason: string;
}

export function CreateCbxCreditFreezeRequestFromJSON(json: any): CreateCbxCreditFreezeRequest {
  return CreateCbxCreditFreezeRequestFromJSONTyped(json, false);
}

export function CreateCbxCreditFreezeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCreditFreezeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sellerUserId': json['sellerUserId'],
    'reason': json['reason'],
  };
}

export function CreateCbxCreditFreezeRequestToJSON(value?: CreateCbxCreditFreezeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sellerUserId': value.sellerUserId,
    'reason': value.reason,
  };
}

