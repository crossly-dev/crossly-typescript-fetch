import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPlaceLiveResponseData,
  GetWorldPlaceLiveResponseDataFromJSON,
  GetWorldPlaceLiveResponseDataFromJSONTyped,
  GetWorldPlaceLiveResponseDataToJSON,
} from './GetWorldPlaceLiveResponseData.ts';

export interface GetWorldPlaceLiveResponse {
  data?: GetWorldPlaceLiveResponseData | null;
}

export function GetWorldPlaceLiveResponseFromJSON(json: any): GetWorldPlaceLiveResponse {
  return GetWorldPlaceLiveResponseFromJSONTyped(json, false);
}

export function GetWorldPlaceLiveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceLiveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetWorldPlaceLiveResponseDataFromJSON(json['data']),
  };
}

export function GetWorldPlaceLiveResponseToJSON(value?: GetWorldPlaceLiveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldPlaceLiveResponseDataToJSON(value.data),
  };
}

