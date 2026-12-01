import { exists, mapValues } from '../../runtime.ts';
import {
  GetLiveStreamAnalyticResponseData,
  GetLiveStreamAnalyticResponseDataFromJSON,
  GetLiveStreamAnalyticResponseDataFromJSONTyped,
  GetLiveStreamAnalyticResponseDataToJSON,
} from './GetLiveStreamAnalyticResponseData.ts';

export interface GetLiveStreamAnalyticResponse {
  data: GetLiveStreamAnalyticResponseData;
}

export function GetLiveStreamAnalyticResponseFromJSON(json: any): GetLiveStreamAnalyticResponse {
  return GetLiveStreamAnalyticResponseFromJSONTyped(json, false);
}

export function GetLiveStreamAnalyticResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamAnalyticResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetLiveStreamAnalyticResponseDataFromJSON(json['data']),
  };
}

export function GetLiveStreamAnalyticResponseToJSON(value?: GetLiveStreamAnalyticResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetLiveStreamAnalyticResponseDataToJSON(value.data),
  };
}

