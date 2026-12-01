import { exists, mapValues } from '../../runtime.ts';
export interface GetCbxSubjectWalletResponseData {
  walletId: string;
  address: string;
  chain: string;
  verifiedAt?: Date | null;
}

export function GetCbxSubjectWalletResponseDataFromJSON(json: any): GetCbxSubjectWalletResponseData {
  return GetCbxSubjectWalletResponseDataFromJSONTyped(json, false);
}

export function GetCbxSubjectWalletResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxSubjectWalletResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'walletId': json['walletId'],
    'address': json['address'],
    'chain': json['chain'],
    'verifiedAt': !exists(json, 'verifiedAt') ? undefined : (json['verifiedAt'] === null ? null : new Date(json['verifiedAt'])),
  };
}

export function GetCbxSubjectWalletResponseDataToJSON(value?: GetCbxSubjectWalletResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'walletId': value.walletId,
    'address': value.address,
    'chain': value.chain,
    'verifiedAt': value.verifiedAt === undefined ? undefined : (value.verifiedAt === null ? null : value.verifiedAt.toISOString()),
  };
}

