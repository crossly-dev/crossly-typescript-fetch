import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticProgramResponseData,
  GetAnalyticProgramResponseDataFromJSON,
  GetAnalyticProgramResponseDataFromJSONTyped,
  GetAnalyticProgramResponseDataToJSON,
} from './GetAnalyticProgramResponseData.ts';

export interface GetAnalyticProgramResponse {
  data: GetAnalyticProgramResponseData;
}

export function GetAnalyticProgramResponseFromJSON(json: any): GetAnalyticProgramResponse {
  return GetAnalyticProgramResponseFromJSONTyped(json, false);
}

export function GetAnalyticProgramResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticProgramResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAnalyticProgramResponseDataFromJSON(json['data']),
  };
}

export function GetAnalyticProgramResponseToJSON(value?: GetAnalyticProgramResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAnalyticProgramResponseDataToJSON(value.data),
  };
}

