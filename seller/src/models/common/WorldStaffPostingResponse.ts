import { exists, mapValues } from '../../runtime.ts';
import {
  WorldStaffPostingResponseData,
  WorldStaffPostingResponseDataFromJSON,
  WorldStaffPostingResponseDataFromJSONTyped,
  WorldStaffPostingResponseDataToJSON,
} from './WorldStaffPostingResponseData.ts';

export interface WorldStaffPostingResponse {
  data: WorldStaffPostingResponseData;
}

export function WorldStaffPostingResponseFromJSON(json: any): WorldStaffPostingResponse {
  return WorldStaffPostingResponseFromJSONTyped(json, false);
}

export function WorldStaffPostingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldStaffPostingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': WorldStaffPostingResponseDataFromJSON(json['data']),
  };
}

export function WorldStaffPostingResponseToJSON(value?: WorldStaffPostingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': WorldStaffPostingResponseDataToJSON(value.data),
  };
}

