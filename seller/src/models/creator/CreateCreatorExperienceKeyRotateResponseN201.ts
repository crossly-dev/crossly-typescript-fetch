import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCreatorExperienceKeyRotateResponseN201Data,
  CreateCreatorExperienceKeyRotateResponseN201DataFromJSON,
  CreateCreatorExperienceKeyRotateResponseN201DataFromJSONTyped,
  CreateCreatorExperienceKeyRotateResponseN201DataToJSON,
} from './CreateCreatorExperienceKeyRotateResponseN201Data.ts';

export interface CreateCreatorExperienceKeyRotateResponseN201 {
  data?: CreateCreatorExperienceKeyRotateResponseN201Data;
}

export function CreateCreatorExperienceKeyRotateResponseN201FromJSON(json: any): CreateCreatorExperienceKeyRotateResponseN201 {
  return CreateCreatorExperienceKeyRotateResponseN201FromJSONTyped(json, false);
}

export function CreateCreatorExperienceKeyRotateResponseN201FromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorExperienceKeyRotateResponseN201 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : CreateCreatorExperienceKeyRotateResponseN201DataFromJSON(json['data']),
  };
}

export function CreateCreatorExperienceKeyRotateResponseN201ToJSON(value?: CreateCreatorExperienceKeyRotateResponseN201 | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCreatorExperienceKeyRotateResponseN201DataToJSON(value.data),
  };
}

