import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCreatorExperienceKeyResponseN201DataKey,
  CreateCreatorExperienceKeyResponseN201DataKeyFromJSON,
  CreateCreatorExperienceKeyResponseN201DataKeyFromJSONTyped,
  CreateCreatorExperienceKeyResponseN201DataKeyToJSON,
} from './CreateCreatorExperienceKeyResponseN201DataKey.ts';

export interface DeleteCreatorExperienceKeyResponse {
  data?: CreateCreatorExperienceKeyResponseN201DataKey;
}

export function DeleteCreatorExperienceKeyResponseFromJSON(json: any): DeleteCreatorExperienceKeyResponse {
  return DeleteCreatorExperienceKeyResponseFromJSONTyped(json, false);
}

export function DeleteCreatorExperienceKeyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteCreatorExperienceKeyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : CreateCreatorExperienceKeyResponseN201DataKeyFromJSON(json['data']),
  };
}

export function DeleteCreatorExperienceKeyResponseToJSON(value?: DeleteCreatorExperienceKeyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCreatorExperienceKeyResponseN201DataKeyToJSON(value.data),
  };
}

