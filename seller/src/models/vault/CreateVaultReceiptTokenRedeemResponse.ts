import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultReceiptTokenConfirmResponseToken,
  CreateVaultReceiptTokenConfirmResponseTokenFromJSON,
  CreateVaultReceiptTokenConfirmResponseTokenFromJSONTyped,
  CreateVaultReceiptTokenConfirmResponseTokenToJSON,
} from './CreateVaultReceiptTokenConfirmResponseToken.ts';

export interface CreateVaultReceiptTokenRedeemResponse {
  token: CreateVaultReceiptTokenConfirmResponseToken;
  transactionBase64: string;
  recentBlockhash: string;
  lastValidBlockHeight: number;
}

export function CreateVaultReceiptTokenRedeemResponseFromJSON(json: any): CreateVaultReceiptTokenRedeemResponse {
  return CreateVaultReceiptTokenRedeemResponseFromJSONTyped(json, false);
}

export function CreateVaultReceiptTokenRedeemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultReceiptTokenRedeemResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'token': CreateVaultReceiptTokenConfirmResponseTokenFromJSON(json['token']),
    'transactionBase64': json['transactionBase64'],
    'recentBlockhash': json['recentBlockhash'],
    'lastValidBlockHeight': json['lastValidBlockHeight'],
  };
}

export function CreateVaultReceiptTokenRedeemResponseToJSON(value?: CreateVaultReceiptTokenRedeemResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'token': CreateVaultReceiptTokenConfirmResponseTokenToJSON(value.token),
    'transactionBase64': value.transactionBase64,
    'recentBlockhash': value.recentBlockhash,
    'lastValidBlockHeight': value.lastValidBlockHeight,
  };
}

