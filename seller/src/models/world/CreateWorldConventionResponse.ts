import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldConventionResponseData,
  CreateWorldConventionResponseDataFromJSON,
  CreateWorldConventionResponseDataFromJSONTyped,
  CreateWorldConventionResponseDataToJSON,
} from './CreateWorldConventionResponseData.ts';

export interface CreateWorldConventionResponse {
  data: CreateWorldConventionResponseData;
}

export function CreateWorldConventionResponseFromJSON(json: any): CreateWorldConventionResponse {
  return CreateWorldConventionResponseFromJSONTyped(json, false);
}

export function CreateWorldConventionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldConventionResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldConventionResponseToJSON(value?: CreateWorldConventionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldConventionResponseDataToJSON(value.data),
  };
}

