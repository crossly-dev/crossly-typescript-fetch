import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCreatorExperienceKeyResponseN201DataKey,
  CreateCreatorExperienceKeyResponseN201DataKeyFromJSON,
  CreateCreatorExperienceKeyResponseN201DataKeyFromJSONTyped,
  CreateCreatorExperienceKeyResponseN201DataKeyToJSON,
} from './CreateCreatorExperienceKeyResponseN201DataKey.ts';

export interface CreateCreatorExperienceKeyResponseN201Data {
  key?: CreateCreatorExperienceKeyResponseN201DataKey;
  token?: string;
}

export function CreateCreatorExperienceKeyResponseN201DataFromJSON(json: any): CreateCreatorExperienceKeyResponseN201Data {
  return CreateCreatorExperienceKeyResponseN201DataFromJSONTyped(json, false);
}

export function CreateCreatorExperienceKeyResponseN201DataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorExperienceKeyResponseN201Data {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': !exists(json, 'key') ? undefined : CreateCreatorExperienceKeyResponseN201DataKeyFromJSON(json['key']),
    'token': !exists(json, 'token') ? undefined : json['token'],
  };
}

export function CreateCreatorExperienceKeyResponseN201DataToJSON(value?: CreateCreatorExperienceKeyResponseN201Data | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': CreateCreatorExperienceKeyResponseN201DataKeyToJSON(value.key),
    'token': value.token,
  };
}

