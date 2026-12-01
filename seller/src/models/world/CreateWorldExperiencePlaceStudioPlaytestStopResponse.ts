import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceStudioPlaytestStopResponseData,
  CreateWorldExperiencePlaceStudioPlaytestStopResponseDataFromJSON,
  CreateWorldExperiencePlaceStudioPlaytestStopResponseDataFromJSONTyped,
  CreateWorldExperiencePlaceStudioPlaytestStopResponseDataToJSON,
} from './CreateWorldExperiencePlaceStudioPlaytestStopResponseData.ts';

export interface CreateWorldExperiencePlaceStudioPlaytestStopResponse {
  data: CreateWorldExperiencePlaceStudioPlaytestStopResponseData;
}

export function CreateWorldExperiencePlaceStudioPlaytestStopResponseFromJSON(json: any): CreateWorldExperiencePlaceStudioPlaytestStopResponse {
  return CreateWorldExperiencePlaceStudioPlaytestStopResponseFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceStudioPlaytestStopResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioPlaytestStopResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperiencePlaceStudioPlaytestStopResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperiencePlaceStudioPlaytestStopResponseToJSON(value?: CreateWorldExperiencePlaceStudioPlaytestStopResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperiencePlaceStudioPlaytestStopResponseDataToJSON(value.data),
  };
}

