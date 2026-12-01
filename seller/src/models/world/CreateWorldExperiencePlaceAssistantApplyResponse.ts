import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceAssistantApplyResponseData,
  CreateWorldExperiencePlaceAssistantApplyResponseDataFromJSON,
  CreateWorldExperiencePlaceAssistantApplyResponseDataFromJSONTyped,
  CreateWorldExperiencePlaceAssistantApplyResponseDataToJSON,
} from './CreateWorldExperiencePlaceAssistantApplyResponseData.ts';

export interface CreateWorldExperiencePlaceAssistantApplyResponse {
  data: CreateWorldExperiencePlaceAssistantApplyResponseData;
}

export function CreateWorldExperiencePlaceAssistantApplyResponseFromJSON(json: any): CreateWorldExperiencePlaceAssistantApplyResponse {
  return CreateWorldExperiencePlaceAssistantApplyResponseFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceAssistantApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceAssistantApplyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperiencePlaceAssistantApplyResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperiencePlaceAssistantApplyResponseToJSON(value?: CreateWorldExperiencePlaceAssistantApplyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperiencePlaceAssistantApplyResponseDataToJSON(value.data),
  };
}

