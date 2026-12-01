import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketIndexFeedFundingResponseLevelLastClose,
  GetVaultMarketIndexFeedFundingResponseLevelLastCloseFromJSON,
  GetVaultMarketIndexFeedFundingResponseLevelLastCloseFromJSONTyped,
  GetVaultMarketIndexFeedFundingResponseLevelLastCloseToJSON,
} from './GetVaultMarketIndexFeedFundingResponseLevelLastClose.ts';

export interface GetVaultMarketIndexFeedFundingResponseLevel {
  value: number;
  basis: string;
  coverageBps: number;
  minCoverageBps: number;
  pricedKeys: number;
  keys: number;
  lastClose?: GetVaultMarketIndexFeedFundingResponseLevelLastClose | null;
}

export function GetVaultMarketIndexFeedFundingResponseLevelFromJSON(json: any): GetVaultMarketIndexFeedFundingResponseLevel {
  return GetVaultMarketIndexFeedFundingResponseLevelFromJSONTyped(json, false);
}

export function GetVaultMarketIndexFeedFundingResponseLevelFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexFeedFundingResponseLevel {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': json['value'],
    'basis': json['basis'],
    'coverageBps': json['coverageBps'],
    'minCoverageBps': json['minCoverageBps'],
    'pricedKeys': json['pricedKeys'],
    'keys': json['keys'],
    'lastClose': !exists(json, 'lastClose') ? undefined : GetVaultMarketIndexFeedFundingResponseLevelLastCloseFromJSON(json['lastClose']),
  };
}

export function GetVaultMarketIndexFeedFundingResponseLevelToJSON(value?: GetVaultMarketIndexFeedFundingResponseLevel | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'value': value.value,
    'basis': value.basis,
    'coverageBps': value.coverageBps,
    'minCoverageBps': value.minCoverageBps,
    'pricedKeys': value.pricedKeys,
    'keys': value.keys,
    'lastClose': GetVaultMarketIndexFeedFundingResponseLevelLastCloseToJSON(value.lastClose),
  };
}

