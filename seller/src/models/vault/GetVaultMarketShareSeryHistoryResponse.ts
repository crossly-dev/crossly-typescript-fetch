import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketShareSeryHistoryResponseCandles,
  GetVaultMarketShareSeryHistoryResponseCandlesFromJSON,
  GetVaultMarketShareSeryHistoryResponseCandlesFromJSONTyped,
  GetVaultMarketShareSeryHistoryResponseCandlesToJSON,
} from './GetVaultMarketShareSeryHistoryResponseCandles.ts';
import {
  ListVaultMarketShareSeryAppraisalsItem,
  ListVaultMarketShareSeryAppraisalsItemFromJSON,
  ListVaultMarketShareSeryAppraisalsItemFromJSONTyped,
  ListVaultMarketShareSeryAppraisalsItemToJSON,
} from './ListVaultMarketShareSeryAppraisalsItem.ts';

export interface GetVaultMarketShareSeryHistoryResponse {
  seriesId: string;
  code: string;
  interval: GetVaultMarketShareSeryHistoryResponseIntervalEnum;
  offeringPriceCents: number;
  offeringAt?: string | null;
  tradingSince?: string | null;
  lastPriceCents: number;
  changeSinceOfferingBps?: number | null;
  trades: number;
  sharesTraded: number;
  high?: number | null;
  low?: number | null;
  candles: Array<GetVaultMarketShareSeryHistoryResponseCandles>;
  appraisals: Array<ListVaultMarketShareSeryAppraisalsItem>;
  note: string;
}

export enum GetVaultMarketShareSeryHistoryResponseIntervalEnum {
  _1d = '1d',
  _1w = '1w',
  _1h = '1h'
}

export function GetVaultMarketShareSeryHistoryResponseFromJSON(json: any): GetVaultMarketShareSeryHistoryResponse {
  return GetVaultMarketShareSeryHistoryResponseFromJSONTyped(json, false);
}

export function GetVaultMarketShareSeryHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryHistoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seriesId': json['seriesId'],
    'code': json['code'],
    'interval': json['interval'],
    'offeringPriceCents': json['offeringPriceCents'],
    'offeringAt': !exists(json, 'offeringAt') ? undefined : json['offeringAt'],
    'tradingSince': !exists(json, 'tradingSince') ? undefined : json['tradingSince'],
    'lastPriceCents': json['lastPriceCents'],
    'changeSinceOfferingBps': !exists(json, 'changeSinceOfferingBps') ? undefined : json['changeSinceOfferingBps'],
    'trades': json['trades'],
    'sharesTraded': json['sharesTraded'],
    'high': !exists(json, 'high') ? undefined : json['high'],
    'low': !exists(json, 'low') ? undefined : json['low'],
    'candles': ((json['candles'] as Array<any>).map(GetVaultMarketShareSeryHistoryResponseCandlesFromJSON)),
    'appraisals': ((json['appraisals'] as Array<any>).map(ListVaultMarketShareSeryAppraisalsItemFromJSON)),
    'note': json['note'],
  };
}

export function GetVaultMarketShareSeryHistoryResponseToJSON(value?: GetVaultMarketShareSeryHistoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seriesId': value.seriesId,
    'code': value.code,
    'interval': value.interval,
    'offeringPriceCents': value.offeringPriceCents,
    'offeringAt': value.offeringAt,
    'tradingSince': value.tradingSince,
    'lastPriceCents': value.lastPriceCents,
    'changeSinceOfferingBps': value.changeSinceOfferingBps,
    'trades': value.trades,
    'sharesTraded': value.sharesTraded,
    'high': value.high,
    'low': value.low,
    'candles': ((value.candles as Array<any>).map(GetVaultMarketShareSeryHistoryResponseCandlesToJSON)),
    'appraisals': ((value.appraisals as Array<any>).map(ListVaultMarketShareSeryAppraisalsItemToJSON)),
    'note': value.note,
  };
}

