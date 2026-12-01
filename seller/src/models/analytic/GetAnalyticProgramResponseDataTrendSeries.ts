import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticProgramResponseDataTrendSeries {
  key: string;
  label: string;
}

export function GetAnalyticProgramResponseDataTrendSeriesFromJSON(json: any): GetAnalyticProgramResponseDataTrendSeries {
  return GetAnalyticProgramResponseDataTrendSeriesFromJSONTyped(json, false);
}

export function GetAnalyticProgramResponseDataTrendSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticProgramResponseDataTrendSeries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
  };
}

export function GetAnalyticProgramResponseDataTrendSeriesToJSON(value?: GetAnalyticProgramResponseDataTrendSeries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
  };
}

