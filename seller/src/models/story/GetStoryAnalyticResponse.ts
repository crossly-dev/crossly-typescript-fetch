import { exists, mapValues } from '../../runtime.ts';
import {
  GetStoryAnalyticResponseData,
  GetStoryAnalyticResponseDataFromJSON,
  GetStoryAnalyticResponseDataFromJSONTyped,
  GetStoryAnalyticResponseDataToJSON,
} from './GetStoryAnalyticResponseData.ts';

export interface GetStoryAnalyticResponse {
  data: GetStoryAnalyticResponseData;
}

export function GetStoryAnalyticResponseFromJSON(json: any): GetStoryAnalyticResponse {
  return GetStoryAnalyticResponseFromJSONTyped(json, false);
}

export function GetStoryAnalyticResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoryAnalyticResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetStoryAnalyticResponseDataFromJSON(json['data']),
  };
}

export function GetStoryAnalyticResponseToJSON(value?: GetStoryAnalyticResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetStoryAnalyticResponseDataToJSON(value.data),
  };
}

