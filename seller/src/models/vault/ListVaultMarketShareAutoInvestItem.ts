import { exists, mapValues } from '../../runtime.ts';
import {
  SeriesIdWeightBps,
  SeriesIdWeightBpsFromJSON,
  SeriesIdWeightBpsFromJSONTyped,
  SeriesIdWeightBpsToJSON,
} from '../common/SeriesIdWeightBps.ts';

export interface ListVaultMarketShareAutoInvestItem {
  id: string;
  venue: string;
  practice: boolean;
  targetKind: ListVaultMarketShareAutoInvestItemTargetKindEnum;
  basketId?: string | null;
  targets: Array<SeriesIdWeightBps>;
  amountCents: number;
  every: ListVaultMarketShareAutoInvestItemEveryEnum;
  carryCents: number;
  maxPremiumBps: number;
  rebalance: boolean;
  status: ListVaultMarketShareAutoInvestItemStatusEnum;
  nextRunAt?: string | null;
  lastRunAt?: string | null;
  createdAt: string;
  note: string;
}

export enum ListVaultMarketShareAutoInvestItemTargetKindEnum {
  Series = 'series',
  Basket = 'basket'
}/**
*/
export enum ListVaultMarketShareAutoInvestItemEveryEnum {
  Weekly = 'weekly',
  Monthly = 'monthly'
}/**
*/
export enum ListVaultMarketShareAutoInvestItemStatusEnum {
  Active = 'active',
  Paused = 'paused',
  Cancelled = 'cancelled'
}

export function ListVaultMarketShareAutoInvestItemFromJSON(json: any): ListVaultMarketShareAutoInvestItem {
  return ListVaultMarketShareAutoInvestItemFromJSONTyped(json, false);
}

export function ListVaultMarketShareAutoInvestItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareAutoInvestItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'venue': json['venue'],
    'practice': json['practice'],
    'targetKind': json['targetKind'],
    'basketId': !exists(json, 'basketId') ? undefined : json['basketId'],
    'targets': ((json['targets'] as Array<any>).map(SeriesIdWeightBpsFromJSON)),
    'amountCents': json['amountCents'],
    'every': json['every'],
    'carryCents': json['carryCents'],
    'maxPremiumBps': json['maxPremiumBps'],
    'rebalance': json['rebalance'],
    'status': json['status'],
    'nextRunAt': !exists(json, 'nextRunAt') ? undefined : json['nextRunAt'],
    'lastRunAt': !exists(json, 'lastRunAt') ? undefined : json['lastRunAt'],
    'createdAt': json['createdAt'],
    'note': json['note'],
  };
}

export function ListVaultMarketShareAutoInvestItemToJSON(value?: ListVaultMarketShareAutoInvestItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'venue': value.venue,
    'practice': value.practice,
    'targetKind': value.targetKind,
    'basketId': value.basketId,
    'targets': ((value.targets as Array<any>).map(SeriesIdWeightBpsToJSON)),
    'amountCents': value.amountCents,
    'every': value.every,
    'carryCents': value.carryCents,
    'maxPremiumBps': value.maxPremiumBps,
    'rebalance': value.rebalance,
    'status': value.status,
    'nextRunAt': value.nextRunAt,
    'lastRunAt': value.lastRunAt,
    'createdAt': value.createdAt,
    'note': value.note,
  };
}

