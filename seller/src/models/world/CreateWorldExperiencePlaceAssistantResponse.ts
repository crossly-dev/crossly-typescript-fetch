import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceAssistantResponseData,
  CreateWorldExperiencePlaceAssistantResponseDataFromJSON,
  CreateWorldExperiencePlaceAssistantResponseDataFromJSONTyped,
  CreateWorldExperiencePlaceAssistantResponseDataToJSON,
} from './CreateWorldExperiencePlaceAssistantResponseData.ts';

export interface CreateWorldExperiencePlaceAssistantResponse {
  data: CreateWorldExperiencePlaceAssistantResponseData;
}

export function CreateWorldExperiencePlaceAssistantResponseFromJSON(json: any): CreateWorldExperiencePlaceAssistantResponse {
  return CreateWorldExperiencePlaceAssistantResponseFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceAssistantResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceAssistantResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperiencePlaceAssistantResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperiencePlaceAssistantResponseToJSON(value?: CreateWorldExperiencePlaceAssistantResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperiencePlaceAssistantResponseDataToJSON(value.data),
  };
}

