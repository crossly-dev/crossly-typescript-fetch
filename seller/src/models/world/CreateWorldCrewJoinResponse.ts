import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldCrewJoinResponseData,
  CreateWorldCrewJoinResponseDataFromJSON,
  CreateWorldCrewJoinResponseDataFromJSONTyped,
  CreateWorldCrewJoinResponseDataToJSON,
} from './CreateWorldCrewJoinResponseData.ts';

export interface CreateWorldCrewJoinResponse {
  data: CreateWorldCrewJoinResponseData;
}

export function CreateWorldCrewJoinResponseFromJSON(json: any): CreateWorldCrewJoinResponse {
  return CreateWorldCrewJoinResponseFromJSONTyped(json, false);
}

export function CreateWorldCrewJoinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldCrewJoinResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldCrewJoinResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldCrewJoinResponseToJSON(value?: CreateWorldCrewJoinResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldCrewJoinResponseDataToJSON(value.data),
  };
}

