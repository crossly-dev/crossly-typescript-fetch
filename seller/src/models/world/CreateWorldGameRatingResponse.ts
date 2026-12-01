import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldGameRatingResponseData,
  CreateWorldGameRatingResponseDataFromJSON,
  CreateWorldGameRatingResponseDataFromJSONTyped,
  CreateWorldGameRatingResponseDataToJSON,
} from './CreateWorldGameRatingResponseData.ts';

export interface CreateWorldGameRatingResponse {
  data: CreateWorldGameRatingResponseData;
}

export function CreateWorldGameRatingResponseFromJSON(json: any): CreateWorldGameRatingResponse {
  return CreateWorldGameRatingResponseFromJSONTyped(json, false);
}

export function CreateWorldGameRatingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGameRatingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldGameRatingResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldGameRatingResponseToJSON(value?: CreateWorldGameRatingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldGameRatingResponseDataToJSON(value.data),
  };
}

