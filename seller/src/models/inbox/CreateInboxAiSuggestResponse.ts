import { exists, mapValues } from '../../runtime.ts';
export interface CreateInboxAiSuggestResponse {
  suggestion: string;
}

export function CreateInboxAiSuggestResponseFromJSON(json: any): CreateInboxAiSuggestResponse {
  return CreateInboxAiSuggestResponseFromJSONTyped(json, false);
}

export function CreateInboxAiSuggestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxAiSuggestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'suggestion': json['suggestion'],
  };
}

export function CreateInboxAiSuggestResponseToJSON(value?: CreateInboxAiSuggestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'suggestion': value.suggestion,
  };
}

