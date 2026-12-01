import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxClaimSendResponseData {
  status: CreateCbxClaimSendResponseDataStatusEnum;
  txSig?: string | null;
  reason?: string | null;
}

export enum CreateCbxClaimSendResponseDataStatusEnum {
  Confirmed = 'confirmed',
  Failed = 'failed',
  Unconfirmed = 'unconfirmed'
}

export function CreateCbxClaimSendResponseDataFromJSON(json: any): CreateCbxClaimSendResponseData {
  return CreateCbxClaimSendResponseDataFromJSONTyped(json, false);
}

export function CreateCbxClaimSendResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxClaimSendResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'txSig': !exists(json, 'txSig') ? undefined : json['txSig'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function CreateCbxClaimSendResponseDataToJSON(value?: CreateCbxClaimSendResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'txSig': value.txSig,
    'reason': value.reason,
  };
}

