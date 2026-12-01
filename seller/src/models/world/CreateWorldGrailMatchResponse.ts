import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldGrailMatchResponseData,
  CreateWorldGrailMatchResponseDataFromJSON,
  CreateWorldGrailMatchResponseDataFromJSONTyped,
  CreateWorldGrailMatchResponseDataToJSON,
} from './CreateWorldGrailMatchResponseData.ts';

export interface CreateWorldGrailMatchResponse {
  data: CreateWorldGrailMatchResponseData;
}

export function CreateWorldGrailMatchResponseFromJSON(json: any): CreateWorldGrailMatchResponse {
  return CreateWorldGrailMatchResponseFromJSONTyped(json, false);
}

export function CreateWorldGrailMatchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGrailMatchResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldGrailMatchResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldGrailMatchResponseToJSON(value?: CreateWorldGrailMatchResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldGrailMatchResponseDataToJSON(value.data),
  };
}

