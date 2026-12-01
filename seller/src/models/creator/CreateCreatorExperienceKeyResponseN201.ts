import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCreatorExperienceKeyResponseN201Data,
  CreateCreatorExperienceKeyResponseN201DataFromJSON,
  CreateCreatorExperienceKeyResponseN201DataFromJSONTyped,
  CreateCreatorExperienceKeyResponseN201DataToJSON,
} from './CreateCreatorExperienceKeyResponseN201Data.ts';

export interface CreateCreatorExperienceKeyResponseN201 {
  data?: CreateCreatorExperienceKeyResponseN201Data;
}

export function CreateCreatorExperienceKeyResponseN201FromJSON(json: any): CreateCreatorExperienceKeyResponseN201 {
  return CreateCreatorExperienceKeyResponseN201FromJSONTyped(json, false);
}

export function CreateCreatorExperienceKeyResponseN201FromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorExperienceKeyResponseN201 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : CreateCreatorExperienceKeyResponseN201DataFromJSON(json['data']),
  };
}

export function CreateCreatorExperienceKeyResponseN201ToJSON(value?: CreateCreatorExperienceKeyResponseN201 | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCreatorExperienceKeyResponseN201DataToJSON(value.data),
  };
}

