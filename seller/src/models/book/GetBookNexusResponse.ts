import { exists, mapValues } from '../../runtime.ts';
import {
  GetBookNexusResponseData,
  GetBookNexusResponseDataFromJSON,
  GetBookNexusResponseDataFromJSONTyped,
  GetBookNexusResponseDataToJSON,
} from './GetBookNexusResponseData.ts';

export interface GetBookNexusResponse {
  data: GetBookNexusResponseData;
}

export function GetBookNexusResponseFromJSON(json: any): GetBookNexusResponse {
  return GetBookNexusResponseFromJSONTyped(json, false);
}

export function GetBookNexusResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookNexusResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBookNexusResponseDataFromJSON(json['data']),
  };
}

export function GetBookNexusResponseToJSON(value?: GetBookNexusResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBookNexusResponseDataToJSON(value.data),
  };
}

