import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticProgramResponseDataBreakdownColumns,
  GetAnalyticProgramResponseDataBreakdownColumnsFromJSON,
  GetAnalyticProgramResponseDataBreakdownColumnsFromJSONTyped,
  GetAnalyticProgramResponseDataBreakdownColumnsToJSON,
} from './GetAnalyticProgramResponseDataBreakdownColumns.ts';

export interface GetAnalyticProgramResponseDataBreakdown {
  title: string;
  columns: Array<GetAnalyticProgramResponseDataBreakdownColumns>;
  rows: Array<{ [key: string]: any; }>;
  /**
   * Optional, one per row: the web page the row's first cell links to (Live: each show's recap).
   */
  rowLinks?: Array<string> | null;
}

export function GetAnalyticProgramResponseDataBreakdownFromJSON(json: any): GetAnalyticProgramResponseDataBreakdown {
  return GetAnalyticProgramResponseDataBreakdownFromJSONTyped(json, false);
}

export function GetAnalyticProgramResponseDataBreakdownFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticProgramResponseDataBreakdown {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'columns': ((json['columns'] as Array<any>).map(GetAnalyticProgramResponseDataBreakdownColumnsFromJSON)),
    'rows': json['rows'],
    'rowLinks': !exists(json, 'rowLinks') ? undefined : json['rowLinks'],
  };
}

export function GetAnalyticProgramResponseDataBreakdownToJSON(value?: GetAnalyticProgramResponseDataBreakdown | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'columns': ((value.columns as Array<any>).map(GetAnalyticProgramResponseDataBreakdownColumnsToJSON)),
    'rows': value.rows,
    'rowLinks': value.rowLinks,
  };
}

