import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldRatingComputeResponseData,
  CreateWorldRatingComputeResponseDataFromJSON,
  CreateWorldRatingComputeResponseDataFromJSONTyped,
  CreateWorldRatingComputeResponseDataToJSON,
} from './CreateWorldRatingComputeResponseData.ts';

export interface CreateWorldRatingComputeResponse {
  data: CreateWorldRatingComputeResponseData;
}

export function CreateWorldRatingComputeResponseFromJSON(json: any): CreateWorldRatingComputeResponse {
  return CreateWorldRatingComputeResponseFromJSONTyped(json, false);
}

export function CreateWorldRatingComputeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldRatingComputeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldRatingComputeResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldRatingComputeResponseToJSON(value?: CreateWorldRatingComputeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldRatingComputeResponseDataToJSON(value.data),
  };
}

