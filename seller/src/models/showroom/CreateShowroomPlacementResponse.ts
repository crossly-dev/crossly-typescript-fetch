import { exists, mapValues } from '../../runtime.ts';
import {
  CreateShowroomPlacementResponseData,
  CreateShowroomPlacementResponseDataFromJSON,
  CreateShowroomPlacementResponseDataFromJSONTyped,
  CreateShowroomPlacementResponseDataToJSON,
} from './CreateShowroomPlacementResponseData.ts';

export interface CreateShowroomPlacementResponse {
  data: CreateShowroomPlacementResponseData;
}

export function CreateShowroomPlacementResponseFromJSON(json: any): CreateShowroomPlacementResponse {
  return CreateShowroomPlacementResponseFromJSONTyped(json, false);
}

export function CreateShowroomPlacementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateShowroomPlacementResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateShowroomPlacementResponseDataFromJSON(json['data']),
  };
}

export function CreateShowroomPlacementResponseToJSON(value?: CreateShowroomPlacementResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateShowroomPlacementResponseDataToJSON(value.data),
  };
}

