import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldFireflyResponseData,
  GetWorldFireflyResponseDataFromJSON,
  GetWorldFireflyResponseDataFromJSONTyped,
  GetWorldFireflyResponseDataToJSON,
} from './GetWorldFireflyResponseData.ts';

export interface GetWorldFireflyResponse {
  data: GetWorldFireflyResponseData;
}

export function GetWorldFireflyResponseFromJSON(json: any): GetWorldFireflyResponse {
  return GetWorldFireflyResponseFromJSONTyped(json, false);
}

export function GetWorldFireflyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldFireflyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldFireflyResponseDataFromJSON(json['data']),
  };
}

export function GetWorldFireflyResponseToJSON(value?: GetWorldFireflyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldFireflyResponseDataToJSON(value.data),
  };
}

