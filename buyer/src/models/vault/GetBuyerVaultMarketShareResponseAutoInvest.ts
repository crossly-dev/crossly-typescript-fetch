import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketShareResponseAutoInvest {
  id: string;
  venue: string;
  practice: boolean;
  targetKind: GetBuyerVaultMarketShareResponseAutoInvestTargetKindEnum;
  basketId?: string | null;
  targets: Array<{ [key: string]: any; }>;
  amountCents: number;
  every: GetBuyerVaultMarketShareResponseAutoInvestEveryEnum;
  carryCents: number;
  maxPremiumBps: number;
  rebalance: boolean;
  status: GetBuyerVaultMarketShareResponseAutoInvestStatusEnum;
  nextRunAt?: string | null;
  lastRunAt?: string | null;
  createdAt: string;
  note: string;
}

export enum GetBuyerVaultMarketShareResponseAutoInvestTargetKindEnum {
  Series = 'series',
  Basket = 'basket'
}/**
*/
export enum GetBuyerVaultMarketShareResponseAutoInvestEveryEnum {
  Weekly = 'weekly',
  Monthly = 'monthly'
}/**
*/
export enum GetBuyerVaultMarketShareResponseAutoInvestStatusEnum {
  Active = 'active',
  Paused = 'paused',
  Cancelled = 'cancelled'
}

export function GetBuyerVaultMarketShareResponseAutoInvestFromJSON(json: any): GetBuyerVaultMarketShareResponseAutoInvest {
  return GetBuyerVaultMarketShareResponseAutoInvestFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareResponseAutoInvestFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareResponseAutoInvest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'venue': json['venue'],
    'practice': json['practice'],
    'targetKind': json['targetKind'],
    'basketId': !exists(json, 'basketId') ? undefined : json['basketId'],
    'targets': json['targets'],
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

export function GetBuyerVaultMarketShareResponseAutoInvestToJSON(value?: GetBuyerVaultMarketShareResponseAutoInvest | null): any {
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
    'targets': value.targets,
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

