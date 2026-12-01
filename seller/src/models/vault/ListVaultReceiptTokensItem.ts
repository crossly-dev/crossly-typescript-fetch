import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultReceiptTokensItemToken,
  ListVaultReceiptTokensItemTokenFromJSON,
  ListVaultReceiptTokensItemTokenFromJSONTyped,
  ListVaultReceiptTokensItemTokenToJSON,
} from './ListVaultReceiptTokensItemToken.ts';

export interface ListVaultReceiptTokensItem {
  vaultItemId: string;
  title?: string | null;
  imageUrl?: string | null;
  bookKey?: string | null;
  status: string;
  receiptNo?: string | null;
  receiptStatus?: string | null;
  pledged: boolean;
  onLoan: boolean;
  token?: ListVaultReceiptTokensItemToken | null;
  /**
   * Whether "Send to my wallet" can start now (the gate open and the unit free).
   */
  exportable: boolean;
  /**
   * Why not, in plain words (null when exportable, or when the gate is closed: see state).
   */
  blocker?: string | null;
}

export function ListVaultReceiptTokensItemFromJSON(json: any): ListVaultReceiptTokensItem {
  return ListVaultReceiptTokensItemFromJSONTyped(json, false);
}

export function ListVaultReceiptTokensItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultReceiptTokensItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'bookKey': !exists(json, 'bookKey') ? undefined : json['bookKey'],
    'status': json['status'],
    'receiptNo': !exists(json, 'receiptNo') ? undefined : json['receiptNo'],
    'receiptStatus': !exists(json, 'receiptStatus') ? undefined : json['receiptStatus'],
    'pledged': json['pledged'],
    'onLoan': json['onLoan'],
    'token': !exists(json, 'token') ? undefined : ListVaultReceiptTokensItemTokenFromJSON(json['token']),
    'exportable': json['exportable'],
    'blocker': !exists(json, 'blocker') ? undefined : json['blocker'],
  };
}

export function ListVaultReceiptTokensItemToJSON(value?: ListVaultReceiptTokensItem | null): any {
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
    'bookKey': value.bookKey,
    'status': value.status,
    'receiptNo': value.receiptNo,
    'receiptStatus': value.receiptStatus,
    'pledged': value.pledged,
    'onLoan': value.onLoan,
    'token': ListVaultReceiptTokensItemTokenToJSON(value.token),
    'exportable': value.exportable,
    'blocker': value.blocker,
  };
}

