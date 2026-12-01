import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorkflowDraftFromPromptResponseDataAi {
  provider: string;
  model: string;
}

export function CreateWorkflowDraftFromPromptResponseDataAiFromJSON(json: any): CreateWorkflowDraftFromPromptResponseDataAi {
  return CreateWorkflowDraftFromPromptResponseDataAiFromJSONTyped(json, false);
}

export function CreateWorkflowDraftFromPromptResponseDataAiFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowDraftFromPromptResponseDataAi {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'provider': json['provider'],
    'model': json['model'],
  };
}

export function CreateWorkflowDraftFromPromptResponseDataAiToJSON(value?: CreateWorkflowDraftFromPromptResponseDataAi | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'provider': value.provider,
    'model': value.model,
  };
}

