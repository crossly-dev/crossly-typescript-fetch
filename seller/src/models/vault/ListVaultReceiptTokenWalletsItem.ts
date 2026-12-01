import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultReceiptTokenWalletsItem {
  wallet: string;
  status: ListVaultReceiptTokenWalletsItemStatusEnum;
  statusText: string;
  /**
   * When the chain entry was last written (allowed or revoked), ISO.
   */
  updatedAt?: string | null;
  /**
   * A transaction for this wallet was built and not seen on chain yet.
   */
  pending: boolean;
}

export enum ListVaultReceiptTokenWalletsItemStatusEnum {
  Revoked = 'revoked',
  Allowed = 'allowed',
  NotAllowed = 'not_allowed'
}

export function ListVaultReceiptTokenWalletsItemFromJSON(json: any): ListVaultReceiptTokenWalletsItem {
  return ListVaultReceiptTokenWalletsItemFromJSONTyped(json, false);
}

export function ListVaultReceiptTokenWalletsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultReceiptTokenWalletsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'wallet': json['wallet'],
    'status': json['status'],
    'statusText': json['statusText'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
    'pending': json['pending'],
  };
}

export function ListVaultReceiptTokenWalletsItemToJSON(value?: ListVaultReceiptTokenWalletsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'wallet': value.wallet,
    'status': value.status,
    'statusText': value.statusText,
    'updatedAt': value.updatedAt,
    'pending': value.pending,
  };
}

