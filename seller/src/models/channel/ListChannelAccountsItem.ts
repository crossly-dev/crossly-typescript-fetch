import { exists, mapValues } from '../../runtime.ts';
import {
  ListChannelAccountsItemCapabilities,
  ListChannelAccountsItemCapabilitiesFromJSON,
  ListChannelAccountsItemCapabilitiesFromJSONTyped,
  ListChannelAccountsItemCapabilitiesToJSON,
} from './ListChannelAccountsItemCapabilities.ts';
import {
  ListChannelAccountsItemExclusions,
  ListChannelAccountsItemExclusionsFromJSON,
  ListChannelAccountsItemExclusionsFromJSONTyped,
  ListChannelAccountsItemExclusionsToJSON,
} from './ListChannelAccountsItemExclusions.ts';
import {
  ListChannelAccountsItemPolicy,
  ListChannelAccountsItemPolicyFromJSON,
  ListChannelAccountsItemPolicyFromJSONTyped,
  ListChannelAccountsItemPolicyToJSON,
} from './ListChannelAccountsItemPolicy.ts';
import {
  ListChannelAccountsItemRestock,
  ListChannelAccountsItemRestockFromJSON,
  ListChannelAccountsItemRestockFromJSONTyped,
  ListChannelAccountsItemRestockToJSON,
} from './ListChannelAccountsItemRestock.ts';
import {
  ListChannelAccountsItemStockPush,
  ListChannelAccountsItemStockPushFromJSON,
  ListChannelAccountsItemStockPushFromJSONTyped,
  ListChannelAccountsItemStockPushToJSON,
} from './ListChannelAccountsItemStockPush.ts';

export interface ListChannelAccountsItem {
  /**
   * The account's own id (the cog's id); null for a legacy channel row with no account left.
   */
  accountId?: string | null;
  platform: string;
  accountSlot: number;
  /**
   * The store these settings belong to (null = a seller with no store yet).
   */
  storefrontId?: string | null;
  /**
   * Account name to show, when we know one.
   */
  label?: string | null;
  /**
   * A live connection exists for this account (false = settings kept for a disconnected account).
   */
  connected: boolean;
  policy: ListChannelAccountsItemPolicy;
  /**
   * What will actually run on sell-out (the requested action, or 'end' where the platform can't).
   */
  effectiveOutOfStockAction: ListChannelAccountsItemEffectiveOutOfStockActionEnum;
  exclusions: ListChannelAccountsItemExclusions;
  capabilities: ListChannelAccountsItemCapabilities;
  restock: ListChannelAccountsItemRestock;
  stockPush: ListChannelAccountsItemStockPush;
  /**
   * True when the account has no row of its own (its values are inherited, or the hard defaults).
   */
  isDefault: boolean;
  /**
   * True when, having no row, the account takes the store's existing choice (inherit.ts): the most common settings
   * across the store's accounts of this platform. Saving writes them as its own.
   */
  inherited: boolean;
  updatedAt?: Date | null;
}

export enum ListChannelAccountsItemEffectiveOutOfStockActionEnum {
  delete = 'delete',
  endOption = 'end',
  zero = 'zero'
}

export function ListChannelAccountsItemFromJSON(json: any): ListChannelAccountsItem {
  return ListChannelAccountsItemFromJSONTyped(json, false);
}

export function ListChannelAccountsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListChannelAccountsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accountId': !exists(json, 'accountId') ? undefined : json['accountId'],
    'platform': json['platform'],
    'accountSlot': json['accountSlot'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'connected': json['connected'],
    'policy': ListChannelAccountsItemPolicyFromJSON(json['policy']),
    'effectiveOutOfStockAction': json['effectiveOutOfStockAction'],
    'exclusions': ListChannelAccountsItemExclusionsFromJSON(json['exclusions']),
    'capabilities': ListChannelAccountsItemCapabilitiesFromJSON(json['capabilities']),
    'restock': ListChannelAccountsItemRestockFromJSON(json['restock']),
    'stockPush': ListChannelAccountsItemStockPushFromJSON(json['stockPush']),
    'isDefault': json['isDefault'],
    'inherited': json['inherited'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : (json['updatedAt'] === null ? null : new Date(json['updatedAt'])),
  };
}

export function ListChannelAccountsItemToJSON(value?: ListChannelAccountsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accountId': value.accountId,
    'platform': value.platform,
    'accountSlot': value.accountSlot,
    'storefrontId': value.storefrontId,
    'label': value.label,
    'connected': value.connected,
    'policy': ListChannelAccountsItemPolicyToJSON(value.policy),
    'effectiveOutOfStockAction': value.effectiveOutOfStockAction,
    'exclusions': ListChannelAccountsItemExclusionsToJSON(value.exclusions),
    'capabilities': ListChannelAccountsItemCapabilitiesToJSON(value.capabilities),
    'restock': ListChannelAccountsItemRestockToJSON(value.restock),
    'stockPush': ListChannelAccountsItemStockPushToJSON(value.stockPush),
    'isDefault': value.isDefault,
    'inherited': value.inherited,
    'updatedAt': value.updatedAt === undefined ? undefined : (value.updatedAt === null ? null : value.updatedAt.toISOString()),
  };
}

