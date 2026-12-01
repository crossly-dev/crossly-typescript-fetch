import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceAssistantApplyResponseDataChanges {
  index: number;
  summary: string;
  issues: Array<string>;
}

export function CreateWorldExperiencePlaceAssistantApplyResponseDataChangesFromJSON(json: any): CreateWorldExperiencePlaceAssistantApplyResponseDataChanges {
  return CreateWorldExperiencePlaceAssistantApplyResponseDataChangesFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceAssistantApplyResponseDataChangesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceAssistantApplyResponseDataChanges {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'index': json['index'],
    'summary': json['summary'],
    'issues': json['issues'],
  };
}

export function CreateWorldExperiencePlaceAssistantApplyResponseDataChangesToJSON(value?: CreateWorldExperiencePlaceAssistantApplyResponseDataChanges | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'index': value.index,
    'summary': value.summary,
    'issues': value.issues,
  };
}

