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
  GetBookExpenseResponseDataRows,
  GetBookExpenseResponseDataRowsFromJSON,
  GetBookExpenseResponseDataRowsFromJSONTyped,
  GetBookExpenseResponseDataRowsToJSON,
} from './GetBookExpenseResponseDataRows.ts';

export interface GetBookExpenseResponseData {
  page: GetAnalyticExperimentResponseDataPage;
  range: GetBookExpenseResponseDataRange;
  totalCents: number;
  rows: Array<GetBookExpenseResponseDataRows>;
}

export function GetBookExpenseResponseDataFromJSON(json: any): GetBookExpenseResponseData {
  return GetBookExpenseResponseDataFromJSONTyped(json, false);
}

export function GetBookExpenseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookExpenseResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'page': GetAnalyticExperimentResponseDataPageFromJSON(json['page']),
    'range': GetBookExpenseResponseDataRangeFromJSON(json['range']),
    'totalCents': json['totalCents'],
    'rows': ((json['rows'] as Array<any>).map(GetBookExpenseResponseDataRowsFromJSON)),
  };
}

export function GetBookExpenseResponseDataToJSON(value?: GetBookExpenseResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'page': GetAnalyticExperimentResponseDataPageToJSON(value.page),
    'range': GetBookExpenseResponseDataRangeToJSON(value.range),
    'totalCents': value.totalCents,
    'rows': ((value.rows as Array<any>).map(GetBookExpenseResponseDataRowsToJSON)),
  };
}

