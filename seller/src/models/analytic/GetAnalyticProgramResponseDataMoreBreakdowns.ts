import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticProgramResponseDataMoreBreakdowns {
  title: string;
  columns: Array<{ [key: string]: any; }>;
  rows: Array<{ [key: string]: any; }>;
  /**
   * Optional, one per row: the web page the row's first cell links to (Live: each show's recap).
   */
  rowLinks?: Array<string> | null;
}

export function GetAnalyticProgramResponseDataMoreBreakdownsFromJSON(json: any): GetAnalyticProgramResponseDataMoreBreakdowns {
  return GetAnalyticProgramResponseDataMoreBreakdownsFromJSONTyped(json, false);
}

export function GetAnalyticProgramResponseDataMoreBreakdownsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticProgramResponseDataMoreBreakdowns {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'columns': json['columns'],
    'rows': json['rows'],
    'rowLinks': !exists(json, 'rowLinks') ? undefined : json['rowLinks'],
  };
}

export function GetAnalyticProgramResponseDataMoreBreakdownsToJSON(value?: GetAnalyticProgramResponseDataMoreBreakdowns | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'columns': value.columns,
    'rows': value.rows,
    'rowLinks': value.rowLinks,
  };
}

