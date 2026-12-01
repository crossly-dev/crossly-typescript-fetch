import { exists, mapValues } from '../../runtime.ts';
import {
  GetShowroomResponseData,
  GetShowroomResponseDataFromJSON,
  GetShowroomResponseDataFromJSONTyped,
  GetShowroomResponseDataToJSON,
} from './GetShowroomResponseData.ts';

export interface GetShowroomResponse {
  data: GetShowroomResponseData;
}

export function GetShowroomResponseFromJSON(json: any): GetShowroomResponse {
  return GetShowroomResponseFromJSONTyped(json, false);
}

export function GetShowroomResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetShowroomResponseDataFromJSON(json['data']),
  };
}

export function GetShowroomResponseToJSON(value?: GetShowroomResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetShowroomResponseDataToJSON(value.data),
  };
}

