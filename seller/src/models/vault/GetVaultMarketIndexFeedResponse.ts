import { exists, mapValues } from '../../runtime.ts';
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
import {
  GetVaultMarketIndexFeedResponseConstituents,
  GetVaultMarketIndexFeedResponseConstituentsFromJSON,
  GetVaultMarketIndexFeedResponseConstituentsFromJSONTyped,
  GetVaultMarketIndexFeedResponseConstituentsToJSON,
} from './GetVaultMarketIndexFeedResponseConstituents.ts';
import {
  GetVaultMarketIndexFeedResponseFunding,
  GetVaultMarketIndexFeedResponseFundingFromJSON,
  GetVaultMarketIndexFeedResponseFundingFromJSONTyped,
  GetVaultMarketIndexFeedResponseFundingToJSON,
} from './GetVaultMarketIndexFeedResponseFunding.ts';
import {
  GetVaultMarketIndexFeedResponseSettlement,
  GetVaultMarketIndexFeedResponseSettlementFromJSON,
  GetVaultMarketIndexFeedResponseSettlementFromJSONTyped,
  GetVaultMarketIndexFeedResponseSettlementToJSON,
} from './GetVaultMarketIndexFeedResponseSettlement.ts';

export interface GetVaultMarketIndexFeedResponse {
  feed: string;
  version: string;
  licensor: string;
  dcm: string;
  asOf: string;
  index: GetVaultMarketIndexFeedFundingResponseIndex;
  level: GetVaultMarketIndexFeedFundingResponseLevel;
  settlement: GetVaultMarketIndexFeedResponseSettlement;
  constituents: Array<GetVaultMarketIndexFeedResponseConstituents>;
  funding: GetVaultMarketIndexFeedResponseFunding;
  note: string;
}

export function GetVaultMarketIndexFeedResponseFromJSON(json: any): GetVaultMarketIndexFeedResponse {
  return GetVaultMarketIndexFeedResponseFromJSONTyped(json, false);
}

export function GetVaultMarketIndexFeedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexFeedResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'feed': json['feed'],
    'version': json['version'],
    'licensor': json['licensor'],
    'dcm': json['dcm'],
    'asOf': json['asOf'],
    'index': GetVaultMarketIndexFeedFundingResponseIndexFromJSON(json['index']),
    'level': GetVaultMarketIndexFeedFundingResponseLevelFromJSON(json['level']),
    'settlement': GetVaultMarketIndexFeedResponseSettlementFromJSON(json['settlement']),
    'constituents': ((json['constituents'] as Array<any>).map(GetVaultMarketIndexFeedResponseConstituentsFromJSON)),
    'funding': GetVaultMarketIndexFeedResponseFundingFromJSON(json['funding']),
    'note': json['note'],
  };
}

export function GetVaultMarketIndexFeedResponseToJSON(value?: GetVaultMarketIndexFeedResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'feed': value.feed,
    'version': value.version,
    'licensor': value.licensor,
    'dcm': value.dcm,
    'asOf': value.asOf,
    'index': GetVaultMarketIndexFeedFundingResponseIndexToJSON(value.index),
    'level': GetVaultMarketIndexFeedFundingResponseLevelToJSON(value.level),
    'settlement': GetVaultMarketIndexFeedResponseSettlementToJSON(value.settlement),
    'constituents': ((value.constituents as Array<any>).map(GetVaultMarketIndexFeedResponseConstituentsToJSON)),
    'funding': GetVaultMarketIndexFeedResponseFundingToJSON(value.funding),
    'note': value.note,
  };
}

