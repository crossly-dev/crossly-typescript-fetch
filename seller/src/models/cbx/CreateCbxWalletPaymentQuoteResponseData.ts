import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxWalletPaymentQuoteResponseData {
  transactionBase64: string;
  baseUnits: string;
  valueCents: number;
  centsPerToken: number;
  sourceTokenAccount: string;
  destinationTokenAccount: string;
  destinationOwner: string;
  recentBlockhash: string;
  lastValidBlockHeight: number;
  payerCanCover?: boolean | null;
}

export function CreateCbxWalletPaymentQuoteResponseDataFromJSON(json: any): CreateCbxWalletPaymentQuoteResponseData {
  return CreateCbxWalletPaymentQuoteResponseDataFromJSONTyped(json, false);
}

export function CreateCbxWalletPaymentQuoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletPaymentQuoteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'transactionBase64': json['transactionBase64'],
    'baseUnits': json['baseUnits'],
    'valueCents': json['valueCents'],
    'centsPerToken': json['centsPerToken'],
    'sourceTokenAccount': json['sourceTokenAccount'],
    'destinationTokenAccount': json['destinationTokenAccount'],
    'destinationOwner': json['destinationOwner'],
    'recentBlockhash': json['recentBlockhash'],
    'lastValidBlockHeight': json['lastValidBlockHeight'],
    'payerCanCover': !exists(json, 'payerCanCover') ? undefined : json['payerCanCover'],
  };
}

export function CreateCbxWalletPaymentQuoteResponseDataToJSON(value?: CreateCbxWalletPaymentQuoteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'transactionBase64': value.transactionBase64,
    'baseUnits': value.baseUnits,
    'valueCents': value.valueCents,
    'centsPerToken': value.centsPerToken,
    'sourceTokenAccount': value.sourceTokenAccount,
    'destinationTokenAccount': value.destinationTokenAccount,
    'destinationOwner': value.destinationOwner,
    'recentBlockhash': value.recentBlockhash,
    'lastValidBlockHeight': value.lastValidBlockHeight,
    'payerCanCover': value.payerCanCover,
  };
}

