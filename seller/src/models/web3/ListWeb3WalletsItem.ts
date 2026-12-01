import { exists, mapValues } from '../../runtime.ts';
export interface ListWeb3WalletsItem {
  id: string;
  family: ListWeb3WalletsItemFamilyEnum;
  address: string;
  label?: string | null;
  verifiedAt?: Date | null;
  lastSyncedAt?: Date | null;
  /**
   * A sync adds new NFTs to inventory (migration 0740); off, it only refreshes the ones already there.
   */
  autoImport: boolean;
  createdAt: Date;
}

export enum ListWeb3WalletsItemFamilyEnum {
  Solana = 'solana',
  Evm = 'evm'
}

export function ListWeb3WalletsItemFromJSON(json: any): ListWeb3WalletsItem {
  return ListWeb3WalletsItemFromJSONTyped(json, false);
}

export function ListWeb3WalletsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3WalletsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'family': json['family'],
    'address': json['address'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'verifiedAt': !exists(json, 'verifiedAt') ? undefined : (json['verifiedAt'] === null ? null : new Date(json['verifiedAt'])),
    'lastSyncedAt': !exists(json, 'lastSyncedAt') ? undefined : (json['lastSyncedAt'] === null ? null : new Date(json['lastSyncedAt'])),
    'autoImport': json['autoImport'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function ListWeb3WalletsItemToJSON(value?: ListWeb3WalletsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'family': value.family,
    'address': value.address,
    'label': value.label,
    'verifiedAt': value.verifiedAt === undefined ? undefined : (value.verifiedAt === null ? null : value.verifiedAt.toISOString()),
    'lastSyncedAt': value.lastSyncedAt === undefined ? undefined : (value.lastSyncedAt === null ? null : value.lastSyncedAt.toISOString()),
    'autoImport': value.autoImport,
    'createdAt': (value.createdAt.toISOString()),
  };
}

