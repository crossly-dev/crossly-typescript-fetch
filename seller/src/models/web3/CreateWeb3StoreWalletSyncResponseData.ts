import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3StoreWalletSyncResponseDataChains,
  CreateWeb3StoreWalletSyncResponseDataChainsFromJSON,
  CreateWeb3StoreWalletSyncResponseDataChainsFromJSONTyped,
  CreateWeb3StoreWalletSyncResponseDataChainsToJSON,
} from './CreateWeb3StoreWalletSyncResponseDataChains.ts';

export interface CreateWeb3StoreWalletSyncResponseData {
  walletId: string;
  added: number;
  updated: number;
  removed: number;
  /**
   * New NFTs left out because the wallet's auto-import is off (add them from the import picker).
   */
  skipped: number;
  chains: Array<CreateWeb3StoreWalletSyncResponseDataChains>;
  syncedAt: string;
}

export function CreateWeb3StoreWalletSyncResponseDataFromJSON(json: any): CreateWeb3StoreWalletSyncResponseData {
  return CreateWeb3StoreWalletSyncResponseDataFromJSONTyped(json, false);
}

export function CreateWeb3StoreWalletSyncResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3StoreWalletSyncResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'walletId': json['walletId'],
    'added': json['added'],
    'updated': json['updated'],
    'removed': json['removed'],
    'skipped': json['skipped'],
    'chains': ((json['chains'] as Array<any>).map(CreateWeb3StoreWalletSyncResponseDataChainsFromJSON)),
    'syncedAt': json['syncedAt'],
  };
}

export function CreateWeb3StoreWalletSyncResponseDataToJSON(value?: CreateWeb3StoreWalletSyncResponseData | null): any {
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
    'removed': value.removed,
    'skipped': value.skipped,
    'chains': ((value.chains as Array<any>).map(CreateWeb3StoreWalletSyncResponseDataChainsToJSON)),
    'syncedAt': value.syncedAt,
  };
}

