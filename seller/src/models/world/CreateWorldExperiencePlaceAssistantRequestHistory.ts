import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceAssistantRequestHistory {
  role: CreateWorldExperiencePlaceAssistantRequestHistoryRoleEnum;
  content: string;
}

export enum CreateWorldExperiencePlaceAssistantRequestHistoryRoleEnum {
  User = 'user',
  Assistant = 'assistant'
}

export function CreateWorldExperiencePlaceAssistantRequestHistoryFromJSON(json: any): CreateWorldExperiencePlaceAssistantRequestHistory {
  return CreateWorldExperiencePlaceAssistantRequestHistoryFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceAssistantRequestHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceAssistantRequestHistory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'role': json['role'],
    'content': json['content'],
  };
}

export function CreateWorldExperiencePlaceAssistantRequestHistoryToJSON(value?: CreateWorldExperiencePlaceAssistantRequestHistory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'role': value.role,
    'content': value.content,
  };
}

