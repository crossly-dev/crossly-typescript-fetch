import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketFollowLeaderboardsItemPerson,
  ListVaultMarketFollowLeaderboardsItemPersonFromJSON,
  ListVaultMarketFollowLeaderboardsItemPersonFromJSONTyped,
  ListVaultMarketFollowLeaderboardsItemPersonToJSON,
} from './ListVaultMarketFollowLeaderboardsItemPerson.ts';

export interface ListVaultMarketFollowLeaderboardsItem {
  rank: number;
  person: ListVaultMarketFollowLeaderboardsItemPerson;
  returnBps: number;
  volatilityBps: number;
  riskAdjusted: number;
  maxDrawdownBps: number;
  days: number;
  markets: number;
  isMe: boolean;
}

export function ListVaultMarketFollowLeaderboardsItemFromJSON(json: any): ListVaultMarketFollowLeaderboardsItem {
  return ListVaultMarketFollowLeaderboardsItemFromJSONTyped(json, false);
}

export function ListVaultMarketFollowLeaderboardsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowLeaderboardsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rank': json['rank'],
    'person': ListVaultMarketFollowLeaderboardsItemPersonFromJSON(json['person']),
    'returnBps': json['returnBps'],
    'volatilityBps': json['volatilityBps'],
    'riskAdjusted': json['riskAdjusted'],
    'maxDrawdownBps': json['maxDrawdownBps'],
    'days': json['days'],
    'markets': json['markets'],
    'isMe': json['isMe'],
  };
}

export function ListVaultMarketFollowLeaderboardsItemToJSON(value?: ListVaultMarketFollowLeaderboardsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rank': value.rank,
    'person': ListVaultMarketFollowLeaderboardsItemPersonToJSON(value.person),
    'returnBps': value.returnBps,
    'volatilityBps': value.volatilityBps,
    'riskAdjusted': value.riskAdjusted,
    'maxDrawdownBps': value.maxDrawdownBps,
    'days': value.days,
    'markets': value.markets,
    'isMe': value.isMe,
  };
}

