import { exists, mapValues } from '../../runtime.ts';
import {
  GetLiveStreamDestinationResponseData,
  GetLiveStreamDestinationResponseDataFromJSON,
  GetLiveStreamDestinationResponseDataFromJSONTyped,
  GetLiveStreamDestinationResponseDataToJSON,
} from './GetLiveStreamDestinationResponseData.ts';

export interface GetLiveStreamDestinationResponse {
  data: GetLiveStreamDestinationResponseData;
}

export function GetLiveStreamDestinationResponseFromJSON(json: any): GetLiveStreamDestinationResponse {
  return GetLiveStreamDestinationResponseFromJSONTyped(json, false);
}

export function GetLiveStreamDestinationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamDestinationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetLiveStreamDestinationResponseDataFromJSON(json['data']),
  };
}

export function GetLiveStreamDestinationResponseToJSON(value?: GetLiveStreamDestinationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetLiveStreamDestinationResponseDataToJSON(value.data),
  };
}

