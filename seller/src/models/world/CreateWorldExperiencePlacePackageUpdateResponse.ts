import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlacePackageUpdateResponseData,
  CreateWorldExperiencePlacePackageUpdateResponseDataFromJSON,
  CreateWorldExperiencePlacePackageUpdateResponseDataFromJSONTyped,
  CreateWorldExperiencePlacePackageUpdateResponseDataToJSON,
} from './CreateWorldExperiencePlacePackageUpdateResponseData.ts';

export interface CreateWorldExperiencePlacePackageUpdateResponse {
  data: CreateWorldExperiencePlacePackageUpdateResponseData;
}

export function CreateWorldExperiencePlacePackageUpdateResponseFromJSON(json: any): CreateWorldExperiencePlacePackageUpdateResponse {
  return CreateWorldExperiencePlacePackageUpdateResponseFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlacePackageUpdateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlacePackageUpdateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperiencePlacePackageUpdateResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperiencePlacePackageUpdateResponseToJSON(value?: CreateWorldExperiencePlacePackageUpdateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperiencePlacePackageUpdateResponseDataToJSON(value.data),
  };
}

