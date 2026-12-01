import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingBulkCrosspostPreflightResponseAccountsAction,
  CreateListingBulkCrosspostPreflightResponseAccountsActionFromJSON,
  CreateListingBulkCrosspostPreflightResponseAccountsActionFromJSONTyped,
  CreateListingBulkCrosspostPreflightResponseAccountsActionToJSON,
} from './CreateListingBulkCrosspostPreflightResponseAccountsAction.ts';
import {
  CreateListingBulkCrosspostPreflightResponseAccountsBlockedCounts,
  CreateListingBulkCrosspostPreflightResponseAccountsBlockedCountsFromJSON,
  CreateListingBulkCrosspostPreflightResponseAccountsBlockedCountsFromJSONTyped,
  CreateListingBulkCrosspostPreflightResponseAccountsBlockedCountsToJSON,
} from './CreateListingBulkCrosspostPreflightResponseAccountsBlockedCounts.ts';

export interface CreateListingBulkCrosspostPreflightResponseAccounts {
  platform: string;
  /**
   * The account's name on the marketplace, when Crossly knows it.
   */
  accountLabel?: string | null;
  accountStatus: CreateListingBulkCrosspostPreflightResponseAccountsAccountStatusEnum;
  /**
   * True when the account is usable and at least one listing will go.
   */
  ready: boolean;
  action?: CreateListingBulkCrosspostPreflightResponseAccountsAction | null;
  /**
   * A fee the seller has to accept (eBay past its free listings): send confirmOverFreeQuota to go ahead.
   */
  notice?: string | null;
  /**
   * How many of the selection would be published there.
   */
  readyCount: number;
  /**
   * The listings that will not go, with why (at most PREFLIGHT_BLOCKED_SAMPLE of them).
   */
  blocked: Array<{ [key: string]: any; }>;
  blockedCounts: CreateListingBulkCrosspostPreflightResponseAccountsBlockedCounts;
}

export enum CreateListingBulkCrosspostPreflightResponseAccountsAccountStatusEnum {
  Active = 'active',
  NotConnected = 'not_connected',
  NeedsLogin = 'needs_login'
}

export function CreateListingBulkCrosspostPreflightResponseAccountsFromJSON(json: any): CreateListingBulkCrosspostPreflightResponseAccounts {
  return CreateListingBulkCrosspostPreflightResponseAccountsFromJSONTyped(json, false);
}

export function CreateListingBulkCrosspostPreflightResponseAccountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkCrosspostPreflightResponseAccounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'accountLabel': !exists(json, 'accountLabel') ? undefined : json['accountLabel'],
    'accountStatus': json['accountStatus'],
    'ready': json['ready'],
    'action': !exists(json, 'action') ? undefined : CreateListingBulkCrosspostPreflightResponseAccountsActionFromJSON(json['action']),
    'notice': !exists(json, 'notice') ? undefined : json['notice'],
    'readyCount': json['readyCount'],
    'blocked': json['blocked'],
    'blockedCounts': CreateListingBulkCrosspostPreflightResponseAccountsBlockedCountsFromJSON(json['blockedCounts']),
  };
}

export function CreateListingBulkCrosspostPreflightResponseAccountsToJSON(value?: CreateListingBulkCrosspostPreflightResponseAccounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'accountLabel': value.accountLabel,
    'accountStatus': value.accountStatus,
    'ready': value.ready,
    'action': CreateListingBulkCrosspostPreflightResponseAccountsActionToJSON(value.action),
    'notice': value.notice,
    'readyCount': value.readyCount,
    'blocked': value.blocked,
    'blockedCounts': CreateListingBulkCrosspostPreflightResponseAccountsBlockedCountsToJSON(value.blockedCounts),
  };
}

