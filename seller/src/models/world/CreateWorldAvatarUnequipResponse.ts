import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldAvatarUnequipResponseData,
  CreateWorldAvatarUnequipResponseDataFromJSON,
  CreateWorldAvatarUnequipResponseDataFromJSONTyped,
  CreateWorldAvatarUnequipResponseDataToJSON,
} from './CreateWorldAvatarUnequipResponseData.ts';

export interface CreateWorldAvatarUnequipResponse {
  data: CreateWorldAvatarUnequipResponseData;
}

export function CreateWorldAvatarUnequipResponseFromJSON(json: any): CreateWorldAvatarUnequipResponse {
  return CreateWorldAvatarUnequipResponseFromJSONTyped(json, false);
}

export function CreateWorldAvatarUnequipResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAvatarUnequipResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldAvatarUnequipResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldAvatarUnequipResponseToJSON(value?: CreateWorldAvatarUnequipResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldAvatarUnequipResponseDataToJSON(value.data),
  };
}

