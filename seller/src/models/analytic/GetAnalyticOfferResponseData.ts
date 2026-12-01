import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticInventoryResponseDataPeriod,
  GetAnalyticInventoryResponseDataPeriodFromJSON,
  GetAnalyticInventoryResponseDataPeriodFromJSONTyped,
  GetAnalyticInventoryResponseDataPeriodToJSON,
} from './GetAnalyticInventoryResponseDataPeriod.ts';
import {
  GetAnalyticOfferResponseDataByPlatform,
  GetAnalyticOfferResponseDataByPlatformFromJSON,
  GetAnalyticOfferResponseDataByPlatformFromJSONTyped,
  GetAnalyticOfferResponseDataByPlatformToJSON,
} from './GetAnalyticOfferResponseDataByPlatform.ts';
import {
  GetAnalyticOfferResponseDataBySource,
  GetAnalyticOfferResponseDataBySourceFromJSON,
  GetAnalyticOfferResponseDataBySourceFromJSONTyped,
  GetAnalyticOfferResponseDataBySourceToJSON,
} from './GetAnalyticOfferResponseDataBySource.ts';
import {
  GetAnalyticOfferResponseDataDiscountBands,
  GetAnalyticOfferResponseDataDiscountBandsFromJSON,
  GetAnalyticOfferResponseDataDiscountBandsFromJSONTyped,
  GetAnalyticOfferResponseDataDiscountBandsToJSON,
} from './GetAnalyticOfferResponseDataDiscountBands.ts';
import {
  GetAnalyticOfferResponseDataKpis,
  GetAnalyticOfferResponseDataKpisFromJSON,
  GetAnalyticOfferResponseDataKpisFromJSONTyped,
  GetAnalyticOfferResponseDataKpisToJSON,
} from './GetAnalyticOfferResponseDataKpis.ts';
import {
  GetAnalyticOfferResponseDataSeries,
  GetAnalyticOfferResponseDataSeriesFromJSON,
  GetAnalyticOfferResponseDataSeriesFromJSONTyped,
  GetAnalyticOfferResponseDataSeriesToJSON,
} from './GetAnalyticOfferResponseDataSeries.ts';
import {
  GetAnalyticOfferResponseDataTotals,
  GetAnalyticOfferResponseDataTotalsFromJSON,
  GetAnalyticOfferResponseDataTotalsFromJSONTyped,
  GetAnalyticOfferResponseDataTotalsToJSON,
} from './GetAnalyticOfferResponseDataTotals.ts';

export interface GetAnalyticOfferResponseData {
  period: GetAnalyticInventoryResponseDataPeriod;
  platform?: string | null;
  kpis: GetAnalyticOfferResponseDataKpis;
  totals: GetAnalyticOfferResponseDataTotals;
  series: Array<GetAnalyticOfferResponseDataSeries>;
  byPlatform: Array<GetAnalyticOfferResponseDataByPlatform>;
  bySource: Array<GetAnalyticOfferResponseDataBySource>;
  discountBands: Array<GetAnalyticOfferResponseDataDiscountBands>;
  /**
   * The band with the most net profit per offer among bands with at least OFFER_BAND_MIN_DECIDED decided offers.
   */
  bestBand?: GetAnalyticOfferResponseDataBestBandEnum;
}

export enum GetAnalyticOfferResponseDataBestBandEnum {
  _05 = '0-5%',
  _510 = '5-10%',
  _1015 = '10-15%',
  _1520 = '15-20%',
  _2030 = '20-30%',
  _30 = '30%+'
}

export function GetAnalyticOfferResponseDataFromJSON(json: any): GetAnalyticOfferResponseData {
  return GetAnalyticOfferResponseDataFromJSONTyped(json, false);
}

export function GetAnalyticOfferResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOfferResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'period': GetAnalyticInventoryResponseDataPeriodFromJSON(json['period']),
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'kpis': GetAnalyticOfferResponseDataKpisFromJSON(json['kpis']),
    'totals': GetAnalyticOfferResponseDataTotalsFromJSON(json['totals']),
    'series': ((json['series'] as Array<any>).map(GetAnalyticOfferResponseDataSeriesFromJSON)),
    'byPlatform': ((json['byPlatform'] as Array<any>).map(GetAnalyticOfferResponseDataByPlatformFromJSON)),
    'bySource': ((json['bySource'] as Array<any>).map(GetAnalyticOfferResponseDataBySourceFromJSON)),
    'discountBands': ((json['discountBands'] as Array<any>).map(GetAnalyticOfferResponseDataDiscountBandsFromJSON)),
    'bestBand': !exists(json, 'bestBand') ? undefined : json['bestBand'],
  };
}

export function GetAnalyticOfferResponseDataToJSON(value?: GetAnalyticOfferResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'period': GetAnalyticInventoryResponseDataPeriodToJSON(value.period),
    'platform': value.platform,
    'kpis': GetAnalyticOfferResponseDataKpisToJSON(value.kpis),
    'totals': GetAnalyticOfferResponseDataTotalsToJSON(value.totals),
    'series': ((value.series as Array<any>).map(GetAnalyticOfferResponseDataSeriesToJSON)),
    'byPlatform': ((value.byPlatform as Array<any>).map(GetAnalyticOfferResponseDataByPlatformToJSON)),
    'bySource': ((value.bySource as Array<any>).map(GetAnalyticOfferResponseDataBySourceToJSON)),
    'discountBands': ((value.discountBands as Array<any>).map(GetAnalyticOfferResponseDataDiscountBandsToJSON)),
    'bestBand': value.bestBand,
  };
}

