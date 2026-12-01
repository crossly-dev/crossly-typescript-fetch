import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticExperimentByIdResponseDataArmsWindow {
  start?: string | null;
  end?: string | null;
}

export function GetAnalyticExperimentByIdResponseDataArmsWindowFromJSON(json: any): GetAnalyticExperimentByIdResponseDataArmsWindow {
  return GetAnalyticExperimentByIdResponseDataArmsWindowFromJSONTyped(json, false);
}

export function GetAnalyticExperimentByIdResponseDataArmsWindowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticExperimentByIdResponseDataArmsWindow {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'start': !exists(json, 'start') ? undefined : json['start'],
    'end': !exists(json, 'end') ? undefined : json['end'],
  };
}

export function GetAnalyticExperimentByIdResponseDataArmsWindowToJSON(value?: GetAnalyticExperimentByIdResponseDataArmsWindow | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'start': value.start,
    'end': value.end,
  };
}

