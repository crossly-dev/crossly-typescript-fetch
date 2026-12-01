import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxWalletPaymentConfirmRequest {
  externalId: string;
  txSig: string;
  subjectId?: string;
  valueCents?: number;
}

export function CreateCbxWalletPaymentConfirmRequestFromJSON(json: any): CreateCbxWalletPaymentConfirmRequest {
  return CreateCbxWalletPaymentConfirmRequestFromJSONTyped(json, false);
}

export function CreateCbxWalletPaymentConfirmRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletPaymentConfirmRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'externalId': json['externalId'],
    'txSig': json['txSig'],
    'subjectId': !exists(json, 'subjectId') ? undefined : json['subjectId'],
    'valueCents': !exists(json, 'valueCents') ? undefined : json['valueCents'],
  };
}

export function CreateCbxWalletPaymentConfirmRequestToJSON(value?: CreateCbxWalletPaymentConfirmRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'externalId': value.externalId,
    'txSig': value.txSig,
    'subjectId': value.subjectId,
    'valueCents': value.valueCents,
  };
}

