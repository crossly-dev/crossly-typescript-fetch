import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3StoreWalletMarketplacesItemYourKey,
  ListWeb3StoreWalletMarketplacesItemYourKeyFromJSON,
  ListWeb3StoreWalletMarketplacesItemYourKeyFromJSONTyped,
  ListWeb3StoreWalletMarketplacesItemYourKeyToJSON,
} from './ListWeb3StoreWalletMarketplacesItemYourKey.ts';

export interface ListWeb3StoreWalletMarketplacesItem {
  marketplace: ListWeb3StoreWalletMarketplacesItemMarketplaceEnum;
  family: ListWeb3StoreWalletMarketplacesItemFamilyEnum;
  keyMode: ListWeb3StoreWalletMarketplacesItemKeyModeEnum;
  /**
   * A key the call can use (Crossly's, or the seller's own).
   */
  hasKey: boolean;
  yourKey?: ListWeb3StoreWalletMarketplacesItemYourKey | null;
  /**
   * Verified store wallets of this network switched on for it.
   */
  enabledWallets: number;
  /**
   * Verified store wallets of this network, switched on or not.
   */
  familyWallets: number;
  live: boolean;
  reason: ListWeb3StoreWalletMarketplacesItemReasonEnum;
}

export enum ListWeb3StoreWalletMarketplacesItemMarketplaceEnum {
  Rarible = 'rarible',
  MagicEden = 'magic_eden',
  Tensor = 'tensor',
  Opensea = 'opensea'
}/**
*/
export enum ListWeb3StoreWalletMarketplacesItemFamilyEnum {
  Solana = 'solana',
  Evm = 'evm'
}/**
*/
export enum ListWeb3StoreWalletMarketplacesItemKeyModeEnum {
  Crossly = 'crossly',
  OwnKey = 'own_key'
}/**
*/
export enum ListWeb3StoreWalletMarketplacesItemReasonEnum {
  Live = 'live',
  NeedsKey = 'needs_key',
  NoStoreWallet = 'no_store_wallet',
  WalletNotEnabled = 'wallet_not_enabled'
}

export function ListWeb3StoreWalletMarketplacesItemFromJSON(json: any): ListWeb3StoreWalletMarketplacesItem {
  return ListWeb3StoreWalletMarketplacesItemFromJSONTyped(json, false);
}

export function ListWeb3StoreWalletMarketplacesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3StoreWalletMarketplacesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'marketplace': json['marketplace'],
    'family': json['family'],
    'keyMode': json['keyMode'],
    'hasKey': json['hasKey'],
    'yourKey': !exists(json, 'yourKey') ? undefined : ListWeb3StoreWalletMarketplacesItemYourKeyFromJSON(json['yourKey']),
    'enabledWallets': json['enabledWallets'],
    'familyWallets': json['familyWallets'],
    'live': json['live'],
    'reason': json['reason'],
  };
}

export function ListWeb3StoreWalletMarketplacesItemToJSON(value?: ListWeb3StoreWalletMarketplacesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'marketplace': value.marketplace,
    'family': value.family,
    'keyMode': value.keyMode,
    'hasKey': value.hasKey,
    'yourKey': ListWeb3StoreWalletMarketplacesItemYourKeyToJSON(value.yourKey),
    'enabledWallets': value.enabledWallets,
    'familyWallets': value.familyWallets,
    'live': value.live,
    'reason': value.reason,
  };
}

