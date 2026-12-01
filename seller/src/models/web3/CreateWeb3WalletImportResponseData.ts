import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3WalletImportResponseData {
  walletId: string;
  added: number;
  updated: number;
  notInWallet: number;
}

export function CreateWeb3WalletImportResponseDataFromJSON(json: any): CreateWeb3WalletImportResponseData {
  return CreateWeb3WalletImportResponseDataFromJSONTyped(json, false);
}

export function CreateWeb3WalletImportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3WalletImportResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'walletId': json['walletId'],
    'added': json['added'],
    'updated': json['updated'],
    'notInWallet': json['notInWallet'],
  };
}

export function CreateWeb3WalletImportResponseDataToJSON(value?: CreateWeb3WalletImportResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'walletId': value.walletId,
    'added': value.added,
    'updated': value.updated,
    'notInWallet': value.notInWallet,
  };
}

