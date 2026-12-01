import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3StoreWalletsItemMarketplacesItem,
  ListWeb3StoreWalletsItemMarketplacesItemFromJSON,
  ListWeb3StoreWalletsItemMarketplacesItemFromJSONTyped,
  ListWeb3StoreWalletsItemMarketplacesItemToJSON,
} from './ListWeb3StoreWalletsItemMarketplacesItem.ts';

export interface ListWeb3StoreWalletsItem {
  walletId: string;
  family: ListWeb3StoreWalletsItemFamilyEnum;
  address: string;
  label?: string | null;
  verifiedAt?: string | null;
  linkedAt: string;
  linkedByUserId?: string | null;
  /**
   * The store's default selling wallet on this network (1124): the one set with setDefaultStoreWallet, else the
   * oldest link of the family. Exactly one per family that has a link.
   */
  isDefault: boolean;
  /**
   * 1187: a sync of this wallet adds new NFTs to this store's inventory.
   */
  autoImport: boolean;
  /**
   * 1197 (spec CN3): the NFT marketplaces this store lists from this wallet on (only its network's).
   */
  marketplaces: Array<ListWeb3StoreWalletsItemMarketplacesItem>;
}

export enum ListWeb3StoreWalletsItemFamilyEnum {
  Solana = 'solana',
  Evm = 'evm'
}

export function ListWeb3StoreWalletsItemFromJSON(json: any): ListWeb3StoreWalletsItem {
  return ListWeb3StoreWalletsItemFromJSONTyped(json, false);
}

export function ListWeb3StoreWalletsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3StoreWalletsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'walletId': json['walletId'],
    'family': json['family'],
    'address': json['address'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'verifiedAt': !exists(json, 'verifiedAt') ? undefined : json['verifiedAt'],
    'linkedAt': json['linkedAt'],
    'linkedByUserId': !exists(json, 'linkedByUserId') ? undefined : json['linkedByUserId'],
    'isDefault': json['isDefault'],
    'autoImport': json['autoImport'],
    'marketplaces': ((json['marketplaces'] as Array<any>).map(ListWeb3StoreWalletsItemMarketplacesItemFromJSON)),
  };
}

export function ListWeb3StoreWalletsItemToJSON(value?: ListWeb3StoreWalletsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'walletId': value.walletId,
    'family': value.family,
    'address': value.address,
    'label': value.label,
    'verifiedAt': value.verifiedAt,
    'linkedAt': value.linkedAt,
    'linkedByUserId': value.linkedByUserId,
    'isDefault': value.isDefault,
    'autoImport': value.autoImport,
    'marketplaces': ((value.marketplaces as Array<any>).map(ListWeb3StoreWalletsItemMarketplacesItemToJSON)),
  };
}

