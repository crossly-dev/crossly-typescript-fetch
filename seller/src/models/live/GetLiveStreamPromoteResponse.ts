import { exists, mapValues } from '../../runtime.ts';
import {
  GetLiveStreamPromoteResponseData,
  GetLiveStreamPromoteResponseDataFromJSON,
  GetLiveStreamPromoteResponseDataFromJSONTyped,
  GetLiveStreamPromoteResponseDataToJSON,
} from './GetLiveStreamPromoteResponseData.ts';

export interface GetLiveStreamPromoteResponse {
  data: GetLiveStreamPromoteResponseData;
}

export function GetLiveStreamPromoteResponseFromJSON(json: any): GetLiveStreamPromoteResponse {
  return GetLiveStreamPromoteResponseFromJSONTyped(json, false);
}

export function GetLiveStreamPromoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamPromoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetLiveStreamPromoteResponseDataFromJSON(json['data']),
  };
}

export function GetLiveStreamPromoteResponseToJSON(value?: GetLiveStreamPromoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetLiveStreamPromoteResponseDataToJSON(value.data),
  };
}

