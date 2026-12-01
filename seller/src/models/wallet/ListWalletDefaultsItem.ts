import { exists, mapValues } from '../../runtime.ts';
import {
  ListWalletDefaultsItemFamiliesItem,
  ListWalletDefaultsItemFamiliesItemFromJSON,
  ListWalletDefaultsItemFamiliesItemFromJSONTyped,
  ListWalletDefaultsItemFamiliesItemToJSON,
} from './ListWalletDefaultsItemFamiliesItem.ts';
import {
  ListWalletDefaultsItemOverrides,
  ListWalletDefaultsItemOverridesFromJSON,
  ListWalletDefaultsItemOverridesFromJSONTyped,
  ListWalletDefaultsItemOverridesToJSON,
} from './ListWalletDefaultsItemOverrides.ts';
import {
  ListWalletDefaultsItemRefKindsItem,
  ListWalletDefaultsItemRefKindsItemFromJSON,
  ListWalletDefaultsItemRefKindsItemFromJSONTyped,
  ListWalletDefaultsItemRefKindsItemToJSON,
} from './ListWalletDefaultsItemRefKindsItem.ts';
import {
  ListWalletDefaultsItemResolved,
  ListWalletDefaultsItemResolvedFromJSON,
  ListWalletDefaultsItemResolvedFromJSONTyped,
  ListWalletDefaultsItemResolvedToJSON,
} from './ListWalletDefaultsItemResolved.ts';

export interface ListWalletDefaultsItem {
  purpose: ListWalletDefaultsItemPurposeEnum;
  label: string;
  help: string;
  families: Array<ListWalletDefaultsItemFamiliesItem>;
  refKinds: Array<ListWalletDefaultsItemRefKindsItem>;
  /**
   * Where the choice is kept: `cbx_subject` rows are changed through the CBX withdrawal link, not here.
   */
  stored: string;
  resolved?: ListWalletDefaultsItemResolved | null;
  /**
   * The explicitly stored default (null = falling back).
   */
  storedWalletId?: string | null;
  overrides: Array<ListWalletDefaultsItemOverrides>;
}

export enum ListWalletDefaultsItemPurposeEnum {
  HolderPerks = 'holder_perks',
  Staking = 'staking',
  CreatorRoyalties = 'creator_royalties',
  CollectionDeploy = 'collection_deploy',
  DropReceive = 'drop_receive',
  GameRewards = 'game_rewards',
  CbxWithdrawals = 'cbx_withdrawals',
  StoreSelling = 'store_selling',
  StoreProceeds = 'store_proceeds',
  Property = 'property',
  VaultReceipts = 'vault_receipts',
  NftImport = 'nft_import',
  BuyerReceive = 'buyer_receive'
}

export function ListWalletDefaultsItemFromJSON(json: any): ListWalletDefaultsItem {
  return ListWalletDefaultsItemFromJSONTyped(json, false);
}

export function ListWalletDefaultsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWalletDefaultsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'purpose': json['purpose'],
    'label': json['label'],
    'help': json['help'],
    'families': ((json['families'] as Array<any>).map(ListWalletDefaultsItemFamiliesItemFromJSON)),
    'refKinds': ((json['refKinds'] as Array<any>).map(ListWalletDefaultsItemRefKindsItemFromJSON)),
    'stored': json['stored'],
    'resolved': !exists(json, 'resolved') ? undefined : ListWalletDefaultsItemResolvedFromJSON(json['resolved']),
    'storedWalletId': !exists(json, 'storedWalletId') ? undefined : json['storedWalletId'],
    'overrides': ((json['overrides'] as Array<any>).map(ListWalletDefaultsItemOverridesFromJSON)),
  };
}

export function ListWalletDefaultsItemToJSON(value?: ListWalletDefaultsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'purpose': value.purpose,
    'label': value.label,
    'help': value.help,
    'families': ((value.families as Array<any>).map(ListWalletDefaultsItemFamiliesItemToJSON)),
    'refKinds': ((value.refKinds as Array<any>).map(ListWalletDefaultsItemRefKindsItemToJSON)),
    'stored': value.stored,
    'resolved': ListWalletDefaultsItemResolvedToJSON(value.resolved),
    'storedWalletId': value.storedWalletId,
    'overrides': ((value.overrides as Array<any>).map(ListWalletDefaultsItemOverridesToJSON)),
  };
}

