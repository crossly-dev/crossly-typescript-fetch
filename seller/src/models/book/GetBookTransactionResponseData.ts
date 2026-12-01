import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticExperimentResponseDataPage,
  GetAnalyticExperimentResponseDataPageFromJSON,
  GetAnalyticExperimentResponseDataPageFromJSONTyped,
  GetAnalyticExperimentResponseDataPageToJSON,
} from '../analytic/GetAnalyticExperimentResponseDataPage.ts';
import {
  GetBookExpenseResponseDataRange,
  GetBookExpenseResponseDataRangeFromJSON,
  GetBookExpenseResponseDataRangeFromJSONTyped,
  GetBookExpenseResponseDataRangeToJSON,
} from './GetBookExpenseResponseDataRange.ts';
import {
  GetBookTransactionResponseDataRows,
  GetBookTransactionResponseDataRowsFromJSON,
  GetBookTransactionResponseDataRowsFromJSONTyped,
  GetBookTransactionResponseDataRowsToJSON,
} from './GetBookTransactionResponseDataRows.ts';
import {
  GetBookTransactionResponseDataTotals,
  GetBookTransactionResponseDataTotalsFromJSON,
  GetBookTransactionResponseDataTotalsFromJSONTyped,
  GetBookTransactionResponseDataTotalsToJSON,
} from './GetBookTransactionResponseDataTotals.ts';

export interface GetBookTransactionResponseData {
  page: GetAnalyticExperimentResponseDataPage;
  range: GetBookExpenseResponseDataRange;
  totals: GetBookTransactionResponseDataTotals;
  rows: Array<GetBookTransactionResponseDataRows>;
}

export function GetBookTransactionResponseDataFromJSON(json: any): GetBookTransactionResponseData {
  return GetBookTransactionResponseDataFromJSONTyped(json, false);
}

export function GetBookTransactionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookTransactionResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'page': GetAnalyticExperimentResponseDataPageFromJSON(json['page']),
    'range': GetBookExpenseResponseDataRangeFromJSON(json['range']),
    'totals': GetBookTransactionResponseDataTotalsFromJSON(json['totals']),
    'rows': ((json['rows'] as Array<any>).map(GetBookTransactionResponseDataRowsFromJSON)),
  };
}

export function GetBookTransactionResponseDataToJSON(value?: GetBookTransactionResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'page': GetAnalyticExperimentResponseDataPageToJSON(value.page),
    'range': GetBookExpenseResponseDataRangeToJSON(value.range),
    'totals': GetBookTransactionResponseDataTotalsToJSON(value.totals),
    'rows': ((value.rows as Array<any>).map(GetBookTransactionResponseDataRowsToJSON)),
  };
}

