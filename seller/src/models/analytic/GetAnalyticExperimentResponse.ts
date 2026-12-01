import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticExperimentResponseData,
  GetAnalyticExperimentResponseDataFromJSON,
  GetAnalyticExperimentResponseDataFromJSONTyped,
  GetAnalyticExperimentResponseDataToJSON,
} from './GetAnalyticExperimentResponseData.ts';

export interface GetAnalyticExperimentResponse {
  data: GetAnalyticExperimentResponseData;
}

export function GetAnalyticExperimentResponseFromJSON(json: any): GetAnalyticExperimentResponse {
  return GetAnalyticExperimentResponseFromJSONTyped(json, false);
}

export function GetAnalyticExperimentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticExperimentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAnalyticExperimentResponseDataFromJSON(json['data']),
  };
}

export function GetAnalyticExperimentResponseToJSON(value?: GetAnalyticExperimentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAnalyticExperimentResponseDataToJSON(value.data),
  };
}

