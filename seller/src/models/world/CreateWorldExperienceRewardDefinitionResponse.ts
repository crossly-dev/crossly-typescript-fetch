import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceRewardDefinitionResponseData,
  CreateWorldExperienceRewardDefinitionResponseDataFromJSON,
  CreateWorldExperienceRewardDefinitionResponseDataFromJSONTyped,
  CreateWorldExperienceRewardDefinitionResponseDataToJSON,
} from './CreateWorldExperienceRewardDefinitionResponseData.ts';

export interface CreateWorldExperienceRewardDefinitionResponse {
  data: CreateWorldExperienceRewardDefinitionResponseData;
}

export function CreateWorldExperienceRewardDefinitionResponseFromJSON(json: any): CreateWorldExperienceRewardDefinitionResponse {
  return CreateWorldExperienceRewardDefinitionResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceRewardDefinitionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceRewardDefinitionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceRewardDefinitionResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceRewardDefinitionResponseToJSON(value?: CreateWorldExperienceRewardDefinitionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceRewardDefinitionResponseDataToJSON(value.data),
  };
}

