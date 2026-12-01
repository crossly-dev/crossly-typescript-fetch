import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketIndexFeedFundingResponseFunding,
  GetVaultMarketIndexFeedFundingResponseFundingFromJSON,
  GetVaultMarketIndexFeedFundingResponseFundingFromJSONTyped,
  GetVaultMarketIndexFeedFundingResponseFundingToJSON,
} from './GetVaultMarketIndexFeedFundingResponseFunding.ts';
import {
  GetVaultMarketIndexFeedFundingResponseIndex,
  GetVaultMarketIndexFeedFundingResponseIndexFromJSON,
  GetVaultMarketIndexFeedFundingResponseIndexFromJSONTyped,
  GetVaultMarketIndexFeedFundingResponseIndexToJSON,
} from './GetVaultMarketIndexFeedFundingResponseIndex.ts';
import {
  GetVaultMarketIndexFeedFundingResponseLevel,
  GetVaultMarketIndexFeedFundingResponseLevelFromJSON,
  GetVaultMarketIndexFeedFundingResponseLevelFromJSONTyped,
  GetVaultMarketIndexFeedFundingResponseLevelToJSON,
} from './GetVaultMarketIndexFeedFundingResponseLevel.ts';

export interface GetVaultMarketIndexFeedFundingResponse {
  index: GetVaultMarketIndexFeedFundingResponseIndex;
  level: GetVaultMarketIndexFeedFundingResponseLevel;
  premiumBps: number;
  interestBps: number;
  funding: GetVaultMarketIndexFeedFundingResponseFunding;
  settledBy: string;
  note: string;
}

export function GetVaultMarketIndexFeedFundingResponseFromJSON(json: any): GetVaultMarketIndexFeedFundingResponse {
  return GetVaultMarketIndexFeedFundingResponseFromJSONTyped(json, false);
}

export function GetVaultMarketIndexFeedFundingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexFeedFundingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'index': GetVaultMarketIndexFeedFundingResponseIndexFromJSON(json['index']),
    'level': GetVaultMarketIndexFeedFundingResponseLevelFromJSON(json['level']),
    'premiumBps': json['premiumBps'],
    'interestBps': json['interestBps'],
    'funding': GetVaultMarketIndexFeedFundingResponseFundingFromJSON(json['funding']),
    'settledBy': json['settledBy'],
    'note': json['note'],
  };
}

export function GetVaultMarketIndexFeedFundingResponseToJSON(value?: GetVaultMarketIndexFeedFundingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'index': GetVaultMarketIndexFeedFundingResponseIndexToJSON(value.index),
    'level': GetVaultMarketIndexFeedFundingResponseLevelToJSON(value.level),
    'premiumBps': value.premiumBps,
    'interestBps': value.interestBps,
    'funding': GetVaultMarketIndexFeedFundingResponseFundingToJSON(value.funding),
    'settledBy': value.settledBy,
    'note': value.note,
  };
}

