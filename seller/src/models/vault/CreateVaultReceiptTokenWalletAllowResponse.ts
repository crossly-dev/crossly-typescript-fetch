import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultReceiptTokenWalletAllowResponse {
  wallet: string;
  transactionBase64: string;
  recentBlockhash: string;
  lastValidBlockHeight: number;
  rentLamports: number;
}

export function CreateVaultReceiptTokenWalletAllowResponseFromJSON(json: any): CreateVaultReceiptTokenWalletAllowResponse {
  return CreateVaultReceiptTokenWalletAllowResponseFromJSONTyped(json, false);
}

export function CreateVaultReceiptTokenWalletAllowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultReceiptTokenWalletAllowResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'wallet': json['wallet'],
    'transactionBase64': json['transactionBase64'],
    'recentBlockhash': json['recentBlockhash'],
    'lastValidBlockHeight': json['lastValidBlockHeight'],
    'rentLamports': json['rentLamports'],
  };
}

export function CreateVaultReceiptTokenWalletAllowResponseToJSON(value?: CreateVaultReceiptTokenWalletAllowResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'wallet': value.wallet,
    'transactionBase64': value.transactionBase64,
    'recentBlockhash': value.recentBlockhash,
    'lastValidBlockHeight': value.lastValidBlockHeight,
    'rentLamports': value.rentLamports,
  };
}

