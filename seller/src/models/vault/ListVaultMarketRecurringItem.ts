import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketMmLpResponseKey,
  CreateVaultMarketMmLpResponseKeyFromJSON,
  CreateVaultMarketMmLpResponseKeyFromJSONTyped,
  CreateVaultMarketMmLpResponseKeyToJSON,
} from './CreateVaultMarketMmLpResponseKey.ts';

export interface ListVaultMarketRecurringItem {
  id: string;
  bookKey: string;
  key?: CreateVaultMarketMmLpResponseKey | null;
  every: string;
  maxPriceCents?: number | null;
  capBpsOverMark?: number | null;
  funding: string;
  hasCard: boolean;
  hasBackupCard: boolean;
  autoLend: boolean;
  active: boolean;
  nextRunAt: string;
  lastRunAt?: string | null;
  createdAt: string;
}

export function ListVaultMarketRecurringItemFromJSON(json: any): ListVaultMarketRecurringItem {
  return ListVaultMarketRecurringItemFromJSONTyped(json, false);
}

export function ListVaultMarketRecurringItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketRecurringItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'bookKey': json['bookKey'],
    'key': !exists(json, 'key') ? undefined : CreateVaultMarketMmLpResponseKeyFromJSON(json['key']),
    'every': json['every'],
    'maxPriceCents': !exists(json, 'maxPriceCents') ? undefined : json['maxPriceCents'],
    'capBpsOverMark': !exists(json, 'capBpsOverMark') ? undefined : json['capBpsOverMark'],
    'funding': json['funding'],
    'hasCard': json['hasCard'],
    'hasBackupCard': json['hasBackupCard'],
    'autoLend': json['autoLend'],
    'active': json['active'],
    'nextRunAt': json['nextRunAt'],
    'lastRunAt': !exists(json, 'lastRunAt') ? undefined : json['lastRunAt'],
    'createdAt': json['createdAt'],
  };
}

export function ListVaultMarketRecurringItemToJSON(value?: ListVaultMarketRecurringItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'bookKey': value.bookKey,
    'key': CreateVaultMarketMmLpResponseKeyToJSON(value.key),
    'every': value.every,
    'maxPriceCents': value.maxPriceCents,
    'capBpsOverMark': value.capBpsOverMark,
    'funding': value.funding,
    'hasCard': value.hasCard,
    'hasBackupCard': value.hasBackupCard,
    'autoLend': value.autoLend,
    'active': value.active,
    'nextRunAt': value.nextRunAt,
    'lastRunAt': value.lastRunAt,
    'createdAt': value.createdAt,
  };
}

