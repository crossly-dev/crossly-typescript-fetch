import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticExperimentByIdResponseDataPrimaryA {
  value?: number | null;
  n: number;
  events: number;
}

export function GetAnalyticExperimentByIdResponseDataPrimaryAFromJSON(json: any): GetAnalyticExperimentByIdResponseDataPrimaryA {
  return GetAnalyticExperimentByIdResponseDataPrimaryAFromJSONTyped(json, false);
}

export function GetAnalyticExperimentByIdResponseDataPrimaryAFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticExperimentByIdResponseDataPrimaryA {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': !exists(json, 'value') ? undefined : json['value'],
    'n': json['n'],
    'events': json['events'],
  };
}

export function GetAnalyticExperimentByIdResponseDataPrimaryAToJSON(value?: GetAnalyticExperimentByIdResponseDataPrimaryA | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'value': value.value,
    'n': value.n,
    'events': value.events,
  };
}

