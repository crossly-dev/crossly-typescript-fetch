import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldAttendantResponseData,
  UpdateWorldAttendantResponseDataFromJSON,
  UpdateWorldAttendantResponseDataFromJSONTyped,
  UpdateWorldAttendantResponseDataToJSON,
} from './UpdateWorldAttendantResponseData.ts';

export interface UpdateWorldAttendantResponse {
  data: UpdateWorldAttendantResponseData;
}

export function UpdateWorldAttendantResponseFromJSON(json: any): UpdateWorldAttendantResponse {
  return UpdateWorldAttendantResponseFromJSONTyped(json, false);
}

export function UpdateWorldAttendantResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAttendantResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldAttendantResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldAttendantResponseToJSON(value?: UpdateWorldAttendantResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldAttendantResponseDataToJSON(value.data),
  };
}

