import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldAvatarEquipResponseData,
  CreateWorldAvatarEquipResponseDataFromJSON,
  CreateWorldAvatarEquipResponseDataFromJSONTyped,
  CreateWorldAvatarEquipResponseDataToJSON,
} from './CreateWorldAvatarEquipResponseData.ts';

export interface CreateWorldAvatarEquipResponse {
  data: CreateWorldAvatarEquipResponseData;
}

export function CreateWorldAvatarEquipResponseFromJSON(json: any): CreateWorldAvatarEquipResponse {
  return CreateWorldAvatarEquipResponseFromJSONTyped(json, false);
}

export function CreateWorldAvatarEquipResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAvatarEquipResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldAvatarEquipResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldAvatarEquipResponseToJSON(value?: CreateWorldAvatarEquipResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldAvatarEquipResponseDataToJSON(value.data),
  };
}

