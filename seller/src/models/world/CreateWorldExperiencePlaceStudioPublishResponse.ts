import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceStudioPublishResponseData,
  CreateWorldExperiencePlaceStudioPublishResponseDataFromJSON,
  CreateWorldExperiencePlaceStudioPublishResponseDataFromJSONTyped,
  CreateWorldExperiencePlaceStudioPublishResponseDataToJSON,
} from './CreateWorldExperiencePlaceStudioPublishResponseData.ts';

export interface CreateWorldExperiencePlaceStudioPublishResponse {
  data: CreateWorldExperiencePlaceStudioPublishResponseData;
}

export function CreateWorldExperiencePlaceStudioPublishResponseFromJSON(json: any): CreateWorldExperiencePlaceStudioPublishResponse {
  return CreateWorldExperiencePlaceStudioPublishResponseFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceStudioPublishResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioPublishResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperiencePlaceStudioPublishResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperiencePlaceStudioPublishResponseToJSON(value?: CreateWorldExperiencePlaceStudioPublishResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperiencePlaceStudioPublishResponseDataToJSON(value.data),
  };
}

