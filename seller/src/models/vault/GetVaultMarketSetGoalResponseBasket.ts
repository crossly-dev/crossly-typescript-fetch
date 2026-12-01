import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketSetGoalBasketsItemCounts,
  ListVaultMarketSetGoalBasketsItemCountsFromJSON,
  ListVaultMarketSetGoalBasketsItemCountsFromJSONTyped,
  ListVaultMarketSetGoalBasketsItemCountsToJSON,
} from './ListVaultMarketSetGoalBasketsItemCounts.ts';
import {
  ListVaultMarketSetGoalBasketsItemLegs,
  ListVaultMarketSetGoalBasketsItemLegsFromJSON,
  ListVaultMarketSetGoalBasketsItemLegsFromJSONTyped,
  ListVaultMarketSetGoalBasketsItemLegsToJSON,
} from './ListVaultMarketSetGoalBasketsItemLegs.ts';

export interface GetVaultMarketSetGoalResponseBasket {
  id: string;
  goalId: string;
  clientBasketId: string;
  status: GetVaultMarketSetGoalResponseBasketStatusEnum;
  endReason?: string | null;
  budgetCents: number;
  maxBpsOverMark: number;
  feeBoundBps: number;
  funding: GetVaultMarketSetGoalResponseBasketFundingEnum;
  source: string;
  committedCents: number;
  spentCents: number;
  leftCents: number;
  counts: ListVaultMarketSetGoalBasketsItemCounts;
  createdAt: string;
  endedAt?: string | null;
  legs: Array<ListVaultMarketSetGoalBasketsItemLegs>;
}

export enum GetVaultMarketSetGoalResponseBasketStatusEnum {
  Completed = 'completed',
  Cancelled = 'cancelled',
  Ended = 'ended',
  Working = 'working'
}/**
*/
export enum GetVaultMarketSetGoalResponseBasketFundingEnum {
  Card = 'card',
  Custodian = 'custodian'
}

export function GetVaultMarketSetGoalResponseBasketFromJSON(json: any): GetVaultMarketSetGoalResponseBasket {
  return GetVaultMarketSetGoalResponseBasketFromJSONTyped(json, false);
}

export function GetVaultMarketSetGoalResponseBasketFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSetGoalResponseBasket {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'goalId': json['goalId'],
    'clientBasketId': json['clientBasketId'],
    'status': json['status'],
    'endReason': !exists(json, 'endReason') ? undefined : json['endReason'],
    'budgetCents': json['budgetCents'],
    'maxBpsOverMark': json['maxBpsOverMark'],
    'feeBoundBps': json['feeBoundBps'],
    'funding': json['funding'],
    'source': json['source'],
    'committedCents': json['committedCents'],
    'spentCents': json['spentCents'],
    'leftCents': json['leftCents'],
    'counts': ListVaultMarketSetGoalBasketsItemCountsFromJSON(json['counts']),
    'createdAt': json['createdAt'],
    'endedAt': !exists(json, 'endedAt') ? undefined : json['endedAt'],
    'legs': ((json['legs'] as Array<any>).map(ListVaultMarketSetGoalBasketsItemLegsFromJSON)),
  };
}

export function GetVaultMarketSetGoalResponseBasketToJSON(value?: GetVaultMarketSetGoalResponseBasket | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'goalId': value.goalId,
    'clientBasketId': value.clientBasketId,
    'status': value.status,
    'endReason': value.endReason,
    'budgetCents': value.budgetCents,
    'maxBpsOverMark': value.maxBpsOverMark,
    'feeBoundBps': value.feeBoundBps,
    'funding': value.funding,
    'source': value.source,
    'committedCents': value.committedCents,
    'spentCents': value.spentCents,
    'leftCents': value.leftCents,
    'counts': ListVaultMarketSetGoalBasketsItemCountsToJSON(value.counts),
    'createdAt': value.createdAt,
    'endedAt': value.endedAt,
    'legs': ((value.legs as Array<any>).map(ListVaultMarketSetGoalBasketsItemLegsToJSON)),
  };
}

