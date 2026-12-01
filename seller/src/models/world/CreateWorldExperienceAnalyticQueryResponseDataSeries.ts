import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceAnalyticQueryResponseDataSeries {
  at: string;
  group: string;
  value?: number | null;
}

export function CreateWorldExperienceAnalyticQueryResponseDataSeriesFromJSON(json: any): CreateWorldExperienceAnalyticQueryResponseDataSeries {
  return CreateWorldExperienceAnalyticQueryResponseDataSeriesFromJSONTyped(json, false);
}

export function CreateWorldExperienceAnalyticQueryResponseDataSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAnalyticQueryResponseDataSeries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'at': json['at'],
    'group': json['group'],
    'value': !exists(json, 'value') ? undefined : json['value'],
  };
}

export function CreateWorldExperienceAnalyticQueryResponseDataSeriesToJSON(value?: CreateWorldExperienceAnalyticQueryResponseDataSeries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'at': value.at,
    'group': value.group,
    'value': value.value,
  };
}

