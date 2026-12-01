import { exists, mapValues } from '../../runtime.ts';
import {
  GetShowroomPlacementResponseData,
  GetShowroomPlacementResponseDataFromJSON,
  GetShowroomPlacementResponseDataFromJSONTyped,
  GetShowroomPlacementResponseDataToJSON,
} from './GetShowroomPlacementResponseData.ts';

export interface GetShowroomPlacementResponse {
  data: GetShowroomPlacementResponseData;
}

export function GetShowroomPlacementResponseFromJSON(json: any): GetShowroomPlacementResponse {
  return GetShowroomPlacementResponseFromJSONTyped(json, false);
}

export function GetShowroomPlacementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomPlacementResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetShowroomPlacementResponseDataFromJSON(json['data']),
  };
}

export function GetShowroomPlacementResponseToJSON(value?: GetShowroomPlacementResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetShowroomPlacementResponseDataToJSON(value.data),
  };
}

