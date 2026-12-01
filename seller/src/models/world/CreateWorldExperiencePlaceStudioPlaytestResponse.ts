import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceStudioPlaytestResponseData,
  CreateWorldExperiencePlaceStudioPlaytestResponseDataFromJSON,
  CreateWorldExperiencePlaceStudioPlaytestResponseDataFromJSONTyped,
  CreateWorldExperiencePlaceStudioPlaytestResponseDataToJSON,
} from './CreateWorldExperiencePlaceStudioPlaytestResponseData.ts';

export interface CreateWorldExperiencePlaceStudioPlaytestResponse {
  data: CreateWorldExperiencePlaceStudioPlaytestResponseData;
}

export function CreateWorldExperiencePlaceStudioPlaytestResponseFromJSON(json: any): CreateWorldExperiencePlaceStudioPlaytestResponse {
  return CreateWorldExperiencePlaceStudioPlaytestResponseFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceStudioPlaytestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioPlaytestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperiencePlaceStudioPlaytestResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperiencePlaceStudioPlaytestResponseToJSON(value?: CreateWorldExperiencePlaceStudioPlaytestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperiencePlaceStudioPlaytestResponseDataToJSON(value.data),
  };
}

