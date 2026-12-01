import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceAssistantResponseDataChecked {
  index: number;
  summary: string;
  issues: Array<string>;
  lint: Array<{ [key: string]: any; }>;
  diff?: Array<{ [key: string]: any; }> | null;
}

export function CreateWorldExperiencePlaceAssistantResponseDataCheckedFromJSON(json: any): CreateWorldExperiencePlaceAssistantResponseDataChecked {
  return CreateWorldExperiencePlaceAssistantResponseDataCheckedFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceAssistantResponseDataCheckedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceAssistantResponseDataChecked {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'index': json['index'],
    'summary': json['summary'],
    'issues': json['issues'],
    'lint': json['lint'],
    'diff': !exists(json, 'diff') ? undefined : json['diff'],
  };
}

export function CreateWorldExperiencePlaceAssistantResponseDataCheckedToJSON(value?: CreateWorldExperiencePlaceAssistantResponseDataChecked | null): any {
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
    'lint': value.lint,
    'diff': value.diff,
  };
}

