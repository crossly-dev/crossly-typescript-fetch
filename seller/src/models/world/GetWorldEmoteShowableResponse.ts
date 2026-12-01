import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldEmoteShowableResponseData,
  GetWorldEmoteShowableResponseDataFromJSON,
  GetWorldEmoteShowableResponseDataFromJSONTyped,
  GetWorldEmoteShowableResponseDataToJSON,
} from './GetWorldEmoteShowableResponseData.ts';

export interface GetWorldEmoteShowableResponse {
  data: GetWorldEmoteShowableResponseData;
}

export function GetWorldEmoteShowableResponseFromJSON(json: any): GetWorldEmoteShowableResponse {
  return GetWorldEmoteShowableResponseFromJSONTyped(json, false);
}

export function GetWorldEmoteShowableResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEmoteShowableResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldEmoteShowableResponseDataFromJSON(json['data']),
  };
}

export function GetWorldEmoteShowableResponseToJSON(value?: GetWorldEmoteShowableResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldEmoteShowableResponseDataToJSON(value.data),
  };
}

