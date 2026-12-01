import { exists, mapValues } from '../../runtime.ts';
import {
  GetProductFeedIssueResponseItems,
  GetProductFeedIssueResponseItemsFromJSON,
  GetProductFeedIssueResponseItemsFromJSONTyped,
  GetProductFeedIssueResponseItemsToJSON,
} from './GetProductFeedIssueResponseItems.ts';
import {
  GetProductFeedReportResponseCurrency,
  GetProductFeedReportResponseCurrencyFromJSON,
  GetProductFeedReportResponseCurrencyFromJSONTyped,
  GetProductFeedReportResponseCurrencyToJSON,
} from './GetProductFeedReportResponseCurrency.ts';
import {
  GetProductFeedReportResponseSample,
  GetProductFeedReportResponseSampleFromJSON,
  GetProductFeedReportResponseSampleFromJSONTyped,
  GetProductFeedReportResponseSampleToJSON,
} from './GetProductFeedReportResponseSample.ts';
import {
  GetProductFeedReportResponseStats,
  GetProductFeedReportResponseStatsFromJSON,
  GetProductFeedReportResponseStatsFromJSONTyped,
  GetProductFeedReportResponseStatsToJSON,
} from './GetProductFeedReportResponseStats.ts';
import {
  GetProductFeedReportResponseStore,
  GetProductFeedReportResponseStoreFromJSON,
  GetProductFeedReportResponseStoreFromJSONTyped,
  GetProductFeedReportResponseStoreToJSON,
} from './GetProductFeedReportResponseStore.ts';

export interface GetProductFeedReportResponse {
  stats: GetProductFeedReportResponseStats;
  /**
   * Rows scanned; equals stats.items + stats.itemsWithErrors.
   */
  scanned: number;
  /**
   * True when the catalogue is bigger than the scan cap and the counts cover only the first part.
   */
  truncated: boolean;
  /**
   * Items with at least one issue (errors first), capped.
   */
  items: Array<GetProductFeedIssueResponseItems>;
  /**
   * The first few items exactly as the channel will receive them.
   */
  sample: Array<GetProductFeedReportResponseSample>;
  store: GetProductFeedReportResponseStore;
  currency: GetProductFeedReportResponseCurrency;
}

export function GetProductFeedReportResponseFromJSON(json: any): GetProductFeedReportResponse {
  return GetProductFeedReportResponseFromJSONTyped(json, false);
}

export function GetProductFeedReportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedReportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'stats': GetProductFeedReportResponseStatsFromJSON(json['stats']),
    'scanned': json['scanned'],
    'truncated': json['truncated'],
    'items': ((json['items'] as Array<any>).map(GetProductFeedIssueResponseItemsFromJSON)),
    'sample': ((json['sample'] as Array<any>).map(GetProductFeedReportResponseSampleFromJSON)),
    'store': GetProductFeedReportResponseStoreFromJSON(json['store']),
    'currency': GetProductFeedReportResponseCurrencyFromJSON(json['currency']),
  };
}

export function GetProductFeedReportResponseToJSON(value?: GetProductFeedReportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'stats': GetProductFeedReportResponseStatsToJSON(value.stats),
    'scanned': value.scanned,
    'truncated': value.truncated,
    'items': ((value.items as Array<any>).map(GetProductFeedIssueResponseItemsToJSON)),
    'sample': ((value.sample as Array<any>).map(GetProductFeedReportResponseSampleToJSON)),
    'store': GetProductFeedReportResponseStoreToJSON(value.store),
    'currency': GetProductFeedReportResponseCurrencyToJSON(value.currency),
  };
}

