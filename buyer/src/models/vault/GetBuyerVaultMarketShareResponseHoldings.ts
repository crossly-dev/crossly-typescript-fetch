import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketShareResponseHoldingsSeries,
  GetBuyerVaultMarketShareResponseHoldingsSeriesFromJSON,
  GetBuyerVaultMarketShareResponseHoldingsSeriesFromJSONTyped,
  GetBuyerVaultMarketShareResponseHoldingsSeriesToJSON,
} from './GetBuyerVaultMarketShareResponseHoldingsSeries.ts';

export interface GetBuyerVaultMarketShareResponseHoldings {
  series: GetBuyerVaultMarketShareResponseHoldingsSeries;
  shares: number;
  costCents: number;
  priceCents: number;
  impliedValueCents: number;
  unrealizedCents: number;
  firstAcquiredAt?: string | null;
  jointVaultId?: string | null;
}

export function GetBuyerVaultMarketShareResponseHoldingsFromJSON(json: any): GetBuyerVaultMarketShareResponseHoldings {
  return GetBuyerVaultMarketShareResponseHoldingsFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareResponseHoldingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareResponseHoldings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'series': GetBuyerVaultMarketShareResponseHoldingsSeriesFromJSON(json['series']),
    'shares': json['shares'],
    'costCents': json['costCents'],
    'priceCents': json['priceCents'],
    'impliedValueCents': json['impliedValueCents'],
    'unrealizedCents': json['unrealizedCents'],
    'firstAcquiredAt': !exists(json, 'firstAcquiredAt') ? undefined : json['firstAcquiredAt'],
    'jointVaultId': !exists(json, 'jointVaultId') ? undefined : json['jointVaultId'],
  };
}

export function GetBuyerVaultMarketShareResponseHoldingsToJSON(value?: GetBuyerVaultMarketShareResponseHoldings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'series': GetBuyerVaultMarketShareResponseHoldingsSeriesToJSON(value.series),
    'shares': value.shares,
    'costCents': value.costCents,
    'priceCents': value.priceCents,
    'impliedValueCents': value.impliedValueCents,
    'unrealizedCents': value.unrealizedCents,
    'firstAcquiredAt': value.firstAcquiredAt,
    'jointVaultId': value.jointVaultId,
  };
}

