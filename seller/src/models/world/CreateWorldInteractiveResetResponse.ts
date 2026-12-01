import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldInteractiveResetResponseData,
  CreateWorldInteractiveResetResponseDataFromJSON,
  CreateWorldInteractiveResetResponseDataFromJSONTyped,
  CreateWorldInteractiveResetResponseDataToJSON,
} from './CreateWorldInteractiveResetResponseData.ts';

export interface CreateWorldInteractiveResetResponse {
  data: CreateWorldInteractiveResetResponseData;
}

export function CreateWorldInteractiveResetResponseFromJSON(json: any): CreateWorldInteractiveResetResponse {
  return CreateWorldInteractiveResetResponseFromJSONTyped(json, false);
}

export function CreateWorldInteractiveResetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveResetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldInteractiveResetResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldInteractiveResetResponseToJSON(value?: CreateWorldInteractiveResetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldInteractiveResetResponseDataToJSON(value.data),
  };
}

