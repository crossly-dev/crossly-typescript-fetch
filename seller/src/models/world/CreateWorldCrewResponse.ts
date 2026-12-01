import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldCrewResponseData,
  CreateWorldCrewResponseDataFromJSON,
  CreateWorldCrewResponseDataFromJSONTyped,
  CreateWorldCrewResponseDataToJSON,
} from './CreateWorldCrewResponseData.ts';

export interface CreateWorldCrewResponse {
  data: CreateWorldCrewResponseData;
}

export function CreateWorldCrewResponseFromJSON(json: any): CreateWorldCrewResponse {
  return CreateWorldCrewResponseFromJSONTyped(json, false);
}

export function CreateWorldCrewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldCrewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldCrewResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldCrewResponseToJSON(value?: CreateWorldCrewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldCrewResponseDataToJSON(value.data),
  };
}

