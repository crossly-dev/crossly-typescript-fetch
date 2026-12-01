import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorkflowDraftFromPromptResponseData,
  CreateWorkflowDraftFromPromptResponseDataFromJSON,
  CreateWorkflowDraftFromPromptResponseDataFromJSONTyped,
  CreateWorkflowDraftFromPromptResponseDataToJSON,
} from './CreateWorkflowDraftFromPromptResponseData.ts';

export interface CreateWorkflowDraftFromPromptResponse {
  data: CreateWorkflowDraftFromPromptResponseData;
}

export function CreateWorkflowDraftFromPromptResponseFromJSON(json: any): CreateWorkflowDraftFromPromptResponse {
  return CreateWorkflowDraftFromPromptResponseFromJSONTyped(json, false);
}

export function CreateWorkflowDraftFromPromptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowDraftFromPromptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorkflowDraftFromPromptResponseDataFromJSON(json['data']),
  };
}

export function CreateWorkflowDraftFromPromptResponseToJSON(value?: CreateWorkflowDraftFromPromptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorkflowDraftFromPromptResponseDataToJSON(value.data),
  };
}

