import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3StoreWalletNftResponseDataReceiptsToken,
  GetWeb3StoreWalletNftResponseDataReceiptsTokenFromJSON,
  GetWeb3StoreWalletNftResponseDataReceiptsTokenFromJSONTyped,
  GetWeb3StoreWalletNftResponseDataReceiptsTokenToJSON,
} from './GetWeb3StoreWalletNftResponseDataReceiptsToken.ts';

export interface GetWeb3StoreWalletNftResponseDataReceipts {
  vaultItemId: string;
  title?: string | null;
  imageUrl?: string | null;
  receiptNo?: string | null;
  pledged: boolean;
  onLoan: boolean;
  exportable: boolean;
  token?: GetWeb3StoreWalletNftResponseDataReceiptsToken | null;
}

export function GetWeb3StoreWalletNftResponseDataReceiptsFromJSON(json: any): GetWeb3StoreWalletNftResponseDataReceipts {
  return GetWeb3StoreWalletNftResponseDataReceiptsFromJSONTyped(json, false);
}

export function GetWeb3StoreWalletNftResponseDataReceiptsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3StoreWalletNftResponseDataReceipts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'receiptNo': !exists(json, 'receiptNo') ? undefined : json['receiptNo'],
    'pledged': json['pledged'],
    'onLoan': json['onLoan'],
    'exportable': json['exportable'],
    'token': !exists(json, 'token') ? undefined : GetWeb3StoreWalletNftResponseDataReceiptsTokenFromJSON(json['token']),
  };
}

export function GetWeb3StoreWalletNftResponseDataReceiptsToJSON(value?: GetWeb3StoreWalletNftResponseDataReceipts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'receiptNo': value.receiptNo,
    'pledged': value.pledged,
    'onLoan': value.onLoan,
    'exportable': value.exportable,
    'token': GetWeb3StoreWalletNftResponseDataReceiptsTokenToJSON(value.token),
  };
}

