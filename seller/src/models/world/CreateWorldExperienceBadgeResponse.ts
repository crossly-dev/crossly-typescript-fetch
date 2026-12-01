import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceBadgeResponseData,
  CreateWorldExperienceBadgeResponseDataFromJSON,
  CreateWorldExperienceBadgeResponseDataFromJSONTyped,
  CreateWorldExperienceBadgeResponseDataToJSON,
} from './CreateWorldExperienceBadgeResponseData.ts';

export interface CreateWorldExperienceBadgeResponse {
  data: CreateWorldExperienceBadgeResponseData;
}

export function CreateWorldExperienceBadgeResponseFromJSON(json: any): CreateWorldExperienceBadgeResponse {
  return CreateWorldExperienceBadgeResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceBadgeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceBadgeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceBadgeResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceBadgeResponseToJSON(value?: CreateWorldExperienceBadgeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceBadgeResponseDataToJSON(value.data),
  };
}

