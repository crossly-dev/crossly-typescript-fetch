import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCreatorExperienceKeyResponseN201DataKey,
  CreateCreatorExperienceKeyResponseN201DataKeyFromJSON,
  CreateCreatorExperienceKeyResponseN201DataKeyFromJSONTyped,
  CreateCreatorExperienceKeyResponseN201DataKeyToJSON,
} from './CreateCreatorExperienceKeyResponseN201DataKey.ts';

export interface CreateCreatorExperienceKeyRotateResponseN201Data {
  key?: CreateCreatorExperienceKeyResponseN201DataKey;
  token?: string;
  previous?: CreateCreatorExperienceKeyResponseN201DataKey;
}

export function CreateCreatorExperienceKeyRotateResponseN201DataFromJSON(json: any): CreateCreatorExperienceKeyRotateResponseN201Data {
  return CreateCreatorExperienceKeyRotateResponseN201DataFromJSONTyped(json, false);
}

export function CreateCreatorExperienceKeyRotateResponseN201DataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorExperienceKeyRotateResponseN201Data {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': !exists(json, 'key') ? undefined : CreateCreatorExperienceKeyResponseN201DataKeyFromJSON(json['key']),
    'token': !exists(json, 'token') ? undefined : json['token'],
    'previous': !exists(json, 'previous') ? undefined : CreateCreatorExperienceKeyResponseN201DataKeyFromJSON(json['previous']),
  };
}

export function CreateCreatorExperienceKeyRotateResponseN201DataToJSON(value?: CreateCreatorExperienceKeyRotateResponseN201Data | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': CreateCreatorExperienceKeyResponseN201DataKeyToJSON(value.key),
    'token': value.token,
    'previous': CreateCreatorExperienceKeyResponseN201DataKeyToJSON(value.previous),
  };
}

