import { exists, mapValues } from '../../runtime.ts';
import {
  AnalyticExperimentResponseData,
  AnalyticExperimentResponseDataFromJSON,
  AnalyticExperimentResponseDataFromJSONTyped,
  AnalyticExperimentResponseDataToJSON,
} from './AnalyticExperimentResponseData.ts';

export interface AnalyticExperimentResponse {
  data: AnalyticExperimentResponseData;
}

export function AnalyticExperimentResponseFromJSON(json: any): AnalyticExperimentResponse {
  return AnalyticExperimentResponseFromJSONTyped(json, false);
}

export function AnalyticExperimentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): AnalyticExperimentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': AnalyticExperimentResponseDataFromJSON(json['data']),
  };
}

export function AnalyticExperimentResponseToJSON(value?: AnalyticExperimentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': AnalyticExperimentResponseDataToJSON(value.data),
  };
}

