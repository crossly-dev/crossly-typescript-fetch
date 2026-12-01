import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketLendingStatementResponseLines,
  GetVaultMarketLendingStatementResponseLinesFromJSON,
  GetVaultMarketLendingStatementResponseLinesFromJSONTyped,
  GetVaultMarketLendingStatementResponseLinesToJSON,
} from './GetVaultMarketLendingStatementResponseLines.ts';

export interface GetVaultMarketLendingStatementResponse {
  day: string;
  live: boolean;
  loans: number;
  belowFloor: number;
  unmarked: number;
  minCoverageBps?: number | null;
  lines: Array<GetVaultMarketLendingStatementResponseLines>;
  floorBps: number;
}

export function GetVaultMarketLendingStatementResponseFromJSON(json: any): GetVaultMarketLendingStatementResponse {
  return GetVaultMarketLendingStatementResponseFromJSONTyped(json, false);
}

export function GetVaultMarketLendingStatementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLendingStatementResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'live': json['live'],
    'loans': json['loans'],
    'belowFloor': json['belowFloor'],
    'unmarked': json['unmarked'],
    'minCoverageBps': !exists(json, 'minCoverageBps') ? undefined : json['minCoverageBps'],
    'lines': ((json['lines'] as Array<any>).map(GetVaultMarketLendingStatementResponseLinesFromJSON)),
    'floorBps': json['floorBps'],
  };
}

export function GetVaultMarketLendingStatementResponseToJSON(value?: GetVaultMarketLendingStatementResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'live': value.live,
    'loans': value.loans,
    'belowFloor': value.belowFloor,
    'unmarked': value.unmarked,
    'minCoverageBps': value.minCoverageBps,
    'lines': ((value.lines as Array<any>).map(GetVaultMarketLendingStatementResponseLinesToJSON)),
    'floorBps': value.floorBps,
  };
}

