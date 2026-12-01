import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketShareMeResponseHoldingsSeries,
  GetVaultMarketShareMeResponseHoldingsSeriesFromJSON,
  GetVaultMarketShareMeResponseHoldingsSeriesFromJSONTyped,
  GetVaultMarketShareMeResponseHoldingsSeriesToJSON,
} from './GetVaultMarketShareMeResponseHoldingsSeries.ts';

export interface GetVaultMarketShareMeResponseHoldings {
  series: GetVaultMarketShareMeResponseHoldingsSeries;
  shares: number;
  costCents: number;
  priceCents: number;
  impliedValueCents: number;
  unrealizedCents: number;
  firstAcquiredAt?: string | null;
  jointVaultId?: string | null;
}

export function GetVaultMarketShareMeResponseHoldingsFromJSON(json: any): GetVaultMarketShareMeResponseHoldings {
  return GetVaultMarketShareMeResponseHoldingsFromJSONTyped(json, false);
}

export function GetVaultMarketShareMeResponseHoldingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareMeResponseHoldings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'series': GetVaultMarketShareMeResponseHoldingsSeriesFromJSON(json['series']),
    'shares': json['shares'],
    'costCents': json['costCents'],
    'priceCents': json['priceCents'],
    'impliedValueCents': json['impliedValueCents'],
    'unrealizedCents': json['unrealizedCents'],
    'firstAcquiredAt': !exists(json, 'firstAcquiredAt') ? undefined : json['firstAcquiredAt'],
    'jointVaultId': !exists(json, 'jointVaultId') ? undefined : json['jointVaultId'],
  };
}

export function GetVaultMarketShareMeResponseHoldingsToJSON(value?: GetVaultMarketShareMeResponseHoldings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'series': GetVaultMarketShareMeResponseHoldingsSeriesToJSON(value.series),
    'shares': value.shares,
    'costCents': value.costCents,
    'priceCents': value.priceCents,
    'impliedValueCents': value.impliedValueCents,
    'unrealizedCents': value.unrealizedCents,
    'firstAcquiredAt': value.firstAcquiredAt,
    'jointVaultId': value.jointVaultId,
  };
}

