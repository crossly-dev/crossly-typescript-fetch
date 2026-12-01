import { exists, mapValues } from '../../runtime.ts';
import {
  GetLiveStreamRecapResponseData,
  GetLiveStreamRecapResponseDataFromJSON,
  GetLiveStreamRecapResponseDataFromJSONTyped,
  GetLiveStreamRecapResponseDataToJSON,
} from './GetLiveStreamRecapResponseData.ts';

export interface GetLiveStreamRecapResponse {
  data: GetLiveStreamRecapResponseData;
}

export function GetLiveStreamRecapResponseFromJSON(json: any): GetLiveStreamRecapResponse {
  return GetLiveStreamRecapResponseFromJSONTyped(json, false);
}

export function GetLiveStreamRecapResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamRecapResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetLiveStreamRecapResponseDataFromJSON(json['data']),
  };
}

export function GetLiveStreamRecapResponseToJSON(value?: GetLiveStreamRecapResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetLiveStreamRecapResponseDataToJSON(value.data),
  };
}

