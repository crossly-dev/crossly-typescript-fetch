import { exists, mapValues } from '../../runtime.ts';
import {
  GetLiveDestinationResponseData,
  GetLiveDestinationResponseDataFromJSON,
  GetLiveDestinationResponseDataFromJSONTyped,
  GetLiveDestinationResponseDataToJSON,
} from './GetLiveDestinationResponseData.ts';

export interface GetLiveDestinationResponse {
  data: GetLiveDestinationResponseData;
}

export function GetLiveDestinationResponseFromJSON(json: any): GetLiveDestinationResponse {
  return GetLiveDestinationResponseFromJSONTyped(json, false);
}

export function GetLiveDestinationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveDestinationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetLiveDestinationResponseDataFromJSON(json['data']),
  };
}

export function GetLiveDestinationResponseToJSON(value?: GetLiveDestinationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetLiveDestinationResponseDataToJSON(value.data),
  };
}

