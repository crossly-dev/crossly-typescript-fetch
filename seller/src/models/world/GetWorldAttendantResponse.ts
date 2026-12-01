import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldAttendantResponseData,
  GetWorldAttendantResponseDataFromJSON,
  GetWorldAttendantResponseDataFromJSONTyped,
  GetWorldAttendantResponseDataToJSON,
} from './GetWorldAttendantResponseData.ts';

export interface GetWorldAttendantResponse {
  data: GetWorldAttendantResponseData;
}

export function GetWorldAttendantResponseFromJSON(json: any): GetWorldAttendantResponse {
  return GetWorldAttendantResponseFromJSONTyped(json, false);
}

export function GetWorldAttendantResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldAttendantResponseDataFromJSON(json['data']),
  };
}

export function GetWorldAttendantResponseToJSON(value?: GetWorldAttendantResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldAttendantResponseDataToJSON(value.data),
  };
}

