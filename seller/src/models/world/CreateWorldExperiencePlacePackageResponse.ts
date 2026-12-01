import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlacePackageResponseData,
  CreateWorldExperiencePlacePackageResponseDataFromJSON,
  CreateWorldExperiencePlacePackageResponseDataFromJSONTyped,
  CreateWorldExperiencePlacePackageResponseDataToJSON,
} from './CreateWorldExperiencePlacePackageResponseData.ts';

export interface CreateWorldExperiencePlacePackageResponse {
  data: CreateWorldExperiencePlacePackageResponseData;
}

export function CreateWorldExperiencePlacePackageResponseFromJSON(json: any): CreateWorldExperiencePlacePackageResponse {
  return CreateWorldExperiencePlacePackageResponseFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlacePackageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlacePackageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperiencePlacePackageResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperiencePlacePackageResponseToJSON(value?: CreateWorldExperiencePlacePackageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperiencePlacePackageResponseDataToJSON(value.data),
  };
}

