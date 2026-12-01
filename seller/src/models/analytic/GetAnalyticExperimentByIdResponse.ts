import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticExperimentByIdResponseData,
  GetAnalyticExperimentByIdResponseDataFromJSON,
  GetAnalyticExperimentByIdResponseDataFromJSONTyped,
  GetAnalyticExperimentByIdResponseDataToJSON,
} from './GetAnalyticExperimentByIdResponseData.ts';

export interface GetAnalyticExperimentByIdResponse {
  data: GetAnalyticExperimentByIdResponseData;
}

export function GetAnalyticExperimentByIdResponseFromJSON(json: any): GetAnalyticExperimentByIdResponse {
  return GetAnalyticExperimentByIdResponseFromJSONTyped(json, false);
}

export function GetAnalyticExperimentByIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticExperimentByIdResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAnalyticExperimentByIdResponseDataFromJSON(json['data']),
  };
}

export function GetAnalyticExperimentByIdResponseToJSON(value?: GetAnalyticExperimentByIdResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAnalyticExperimentByIdResponseDataToJSON(value.data),
  };
}

