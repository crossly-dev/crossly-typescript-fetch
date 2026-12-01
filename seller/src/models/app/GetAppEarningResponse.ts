import { exists, mapValues } from '../../runtime.ts';
import {
  GetAppEarningResponseLedger,
  GetAppEarningResponseLedgerFromJSON,
  GetAppEarningResponseLedgerFromJSONTyped,
  GetAppEarningResponseLedgerToJSON,
} from './GetAppEarningResponseLedger.ts';
import {
  GetAppEarningResponseSummary,
  GetAppEarningResponseSummaryFromJSON,
  GetAppEarningResponseSummaryFromJSONTyped,
  GetAppEarningResponseSummaryToJSON,
} from './GetAppEarningResponseSummary.ts';
import {
  IdName,
  IdNameFromJSON,
  IdNameFromJSONTyped,
  IdNameToJSON,
} from '../common/IdName.ts';

export interface GetAppEarningResponse {
  summary: GetAppEarningResponseSummary;
  ledger: Array<GetAppEarningResponseLedger>;
  store?: IdName | null;
  /**
   * True while the app has no store: earnings keep accruing and wait here, never lost.
   */
  held: boolean;
}

export function GetAppEarningResponseFromJSON(json: any): GetAppEarningResponse {
  return GetAppEarningResponseFromJSONTyped(json, false);
}

export function GetAppEarningResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAppEarningResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'summary': GetAppEarningResponseSummaryFromJSON(json['summary']),
    'ledger': ((json['ledger'] as Array<any>).map(GetAppEarningResponseLedgerFromJSON)),
    'store': !exists(json, 'store') ? undefined : IdNameFromJSON(json['store']),
    'held': json['held'],
  };
}

export function GetAppEarningResponseToJSON(value?: GetAppEarningResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'summary': GetAppEarningResponseSummaryToJSON(value.summary),
    'ledger': ((value.ledger as Array<any>).map(GetAppEarningResponseLedgerToJSON)),
    'store': IdNameToJSON(value.store),
    'held': value.held,
  };
}

