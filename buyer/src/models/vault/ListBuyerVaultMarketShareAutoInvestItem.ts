import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerVaultMarketShareAutoInvestItemTargets,
  ListBuyerVaultMarketShareAutoInvestItemTargetsFromJSON,
  ListBuyerVaultMarketShareAutoInvestItemTargetsFromJSONTyped,
  ListBuyerVaultMarketShareAutoInvestItemTargetsToJSON,
} from './ListBuyerVaultMarketShareAutoInvestItemTargets.ts';

export interface ListBuyerVaultMarketShareAutoInvestItem {
  id: string;
  venue: string;
  practice: boolean;
  targetKind: ListBuyerVaultMarketShareAutoInvestItemTargetKindEnum;
  basketId?: string | null;
  targets: Array<ListBuyerVaultMarketShareAutoInvestItemTargets>;
  amountCents: number;
  every: ListBuyerVaultMarketShareAutoInvestItemEveryEnum;
  carryCents: number;
  maxPremiumBps: number;
  rebalance: boolean;
  status: ListBuyerVaultMarketShareAutoInvestItemStatusEnum;
  nextRunAt?: string | null;
  lastRunAt?: string | null;
  createdAt: string;
  note: string;
}

export enum ListBuyerVaultMarketShareAutoInvestItemTargetKindEnum {
  Series = 'series',
  Basket = 'basket'
}/**
*/
export enum ListBuyerVaultMarketShareAutoInvestItemEveryEnum {
  Weekly = 'weekly',
  Monthly = 'monthly'
}/**
*/
export enum ListBuyerVaultMarketShareAutoInvestItemStatusEnum {
  Active = 'active',
  Paused = 'paused',
  Cancelled = 'cancelled'
}

export function ListBuyerVaultMarketShareAutoInvestItemFromJSON(json: any): ListBuyerVaultMarketShareAutoInvestItem {
  return ListBuyerVaultMarketShareAutoInvestItemFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketShareAutoInvestItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketShareAutoInvestItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'venue': json['venue'],
    'practice': json['practice'],
    'targetKind': json['targetKind'],
    'basketId': !exists(json, 'basketId') ? undefined : json['basketId'],
    'targets': ((json['targets'] as Array<any>).map(ListBuyerVaultMarketShareAutoInvestItemTargetsFromJSON)),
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

export function ListBuyerVaultMarketShareAutoInvestItemToJSON(value?: ListBuyerVaultMarketShareAutoInvestItem | null): any {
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
    'targets': ((value.targets as Array<any>).map(ListBuyerVaultMarketShareAutoInvestItemTargetsToJSON)),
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

