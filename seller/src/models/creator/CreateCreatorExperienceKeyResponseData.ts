import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorExperienceKeysItem,
  ListCreatorExperienceKeysItemFromJSON,
  ListCreatorExperienceKeysItemFromJSONTyped,
  ListCreatorExperienceKeysItemToJSON,
} from './ListCreatorExperienceKeysItem.ts';

export interface CreateCreatorExperienceKeyResponseData {
  key: ListCreatorExperienceKeysItem;
  token: string;
}

export function CreateCreatorExperienceKeyResponseDataFromJSON(json: any): CreateCreatorExperienceKeyResponseData {
  return CreateCreatorExperienceKeyResponseDataFromJSONTyped(json, false);
}

export function CreateCreatorExperienceKeyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorExperienceKeyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': ListCreatorExperienceKeysItemFromJSON(json['key']),
    'token': json['token'],
  };
}

export function CreateCreatorExperienceKeyResponseDataToJSON(value?: CreateCreatorExperienceKeyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': ListCreatorExperienceKeysItemToJSON(value.key),
    'token': value.token,
  };
}

