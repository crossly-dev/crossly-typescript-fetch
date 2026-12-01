import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticProgramResponseDataBreakdownColumns {
  key: string;
  label: string;
  kind: GetAnalyticProgramResponseDataBreakdownColumnsKindEnum;
}

export enum GetAnalyticProgramResponseDataBreakdownColumnsKindEnum {
  Date = 'date',
  Text = 'text',
  Days = 'days',
  Count = 'count',
  Rate = 'rate',
  Cents = 'cents',
  Ratio = 'ratio'
}

export function GetAnalyticProgramResponseDataBreakdownColumnsFromJSON(json: any): GetAnalyticProgramResponseDataBreakdownColumns {
  return GetAnalyticProgramResponseDataBreakdownColumnsFromJSONTyped(json, false);
}

export function GetAnalyticProgramResponseDataBreakdownColumnsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticProgramResponseDataBreakdownColumns {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'kind': json['kind'],
  };
}

export function GetAnalyticProgramResponseDataBreakdownColumnsToJSON(value?: GetAnalyticProgramResponseDataBreakdownColumns | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'kind': value.kind,
  };
}

