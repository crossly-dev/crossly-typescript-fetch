import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldWorkEarningResponseDataTotalsCash,
  GetWorldWorkEarningResponseDataTotalsCashFromJSON,
  GetWorldWorkEarningResponseDataTotalsCashFromJSONTyped,
  GetWorldWorkEarningResponseDataTotalsCashToJSON,
} from './GetWorldWorkEarningResponseDataTotalsCash.ts';

export interface GetWorldWorkEarningResponseDataTotals {
  cash: GetWorldWorkEarningResponseDataTotalsCash;
  cbx: GetWorldWorkEarningResponseDataTotalsCash;
  bucks: GetWorldWorkEarningResponseDataTotalsCash;
}

export function GetWorldWorkEarningResponseDataTotalsFromJSON(json: any): GetWorldWorkEarningResponseDataTotals {
  return GetWorldWorkEarningResponseDataTotalsFromJSONTyped(json, false);
}

export function GetWorldWorkEarningResponseDataTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWorkEarningResponseDataTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cash': GetWorldWorkEarningResponseDataTotalsCashFromJSON(json['cash']),
    'cbx': GetWorldWorkEarningResponseDataTotalsCashFromJSON(json['cbx']),
    'bucks': GetWorldWorkEarningResponseDataTotalsCashFromJSON(json['bucks']),
  };
}

export function GetWorldWorkEarningResponseDataTotalsToJSON(value?: GetWorldWorkEarningResponseDataTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cash': GetWorldWorkEarningResponseDataTotalsCashToJSON(value.cash),
    'cbx': GetWorldWorkEarningResponseDataTotalsCashToJSON(value.cbx),
    'bucks': GetWorldWorkEarningResponseDataTotalsCashToJSON(value.bucks),
  };
}

