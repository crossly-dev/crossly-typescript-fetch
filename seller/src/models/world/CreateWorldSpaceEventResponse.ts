import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldSpaceEventResponseData,
  CreateWorldSpaceEventResponseDataFromJSON,
  CreateWorldSpaceEventResponseDataFromJSONTyped,
  CreateWorldSpaceEventResponseDataToJSON,
} from './CreateWorldSpaceEventResponseData.ts';

export interface CreateWorldSpaceEventResponse {
  data: CreateWorldSpaceEventResponseData;
}

export function CreateWorldSpaceEventResponseFromJSON(json: any): CreateWorldSpaceEventResponse {
  return CreateWorldSpaceEventResponseFromJSONTyped(json, false);
}

export function CreateWorldSpaceEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceEventResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldSpaceEventResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldSpaceEventResponseToJSON(value?: CreateWorldSpaceEventResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldSpaceEventResponseDataToJSON(value.data),
  };
}

