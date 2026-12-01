import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldAvatarWearableResponseData,
  CreateWorldAvatarWearableResponseDataFromJSON,
  CreateWorldAvatarWearableResponseDataFromJSONTyped,
  CreateWorldAvatarWearableResponseDataToJSON,
} from './CreateWorldAvatarWearableResponseData.ts';

export interface CreateWorldAvatarWearableResponse {
  data: CreateWorldAvatarWearableResponseData;
}

export function CreateWorldAvatarWearableResponseFromJSON(json: any): CreateWorldAvatarWearableResponse {
  return CreateWorldAvatarWearableResponseFromJSONTyped(json, false);
}

export function CreateWorldAvatarWearableResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAvatarWearableResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldAvatarWearableResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldAvatarWearableResponseToJSON(value?: CreateWorldAvatarWearableResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldAvatarWearableResponseDataToJSON(value.data),
  };
}

