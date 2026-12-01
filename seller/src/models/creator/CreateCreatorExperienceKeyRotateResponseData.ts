import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorExperienceKeysItem,
  ListCreatorExperienceKeysItemFromJSON,
  ListCreatorExperienceKeysItemFromJSONTyped,
  ListCreatorExperienceKeysItemToJSON,
} from './ListCreatorExperienceKeysItem.ts';

export interface CreateCreatorExperienceKeyRotateResponseData {
  key: ListCreatorExperienceKeysItem;
  token: string;
  previous: ListCreatorExperienceKeysItem;
}

export function CreateCreatorExperienceKeyRotateResponseDataFromJSON(json: any): CreateCreatorExperienceKeyRotateResponseData {
  return CreateCreatorExperienceKeyRotateResponseDataFromJSONTyped(json, false);
}

export function CreateCreatorExperienceKeyRotateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorExperienceKeyRotateResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': ListCreatorExperienceKeysItemFromJSON(json['key']),
    'token': json['token'],
    'previous': ListCreatorExperienceKeysItemFromJSON(json['previous']),
  };
}

export function CreateCreatorExperienceKeyRotateResponseDataToJSON(value?: CreateCreatorExperienceKeyRotateResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': ListCreatorExperienceKeysItemToJSON(value.key),
    'token': value.token,
    'previous': ListCreatorExperienceKeysItemToJSON(value.previous),
  };
}

