import { exists, mapValues } from '../../runtime.ts';
export interface CreateAiHelpResponse {
  answer: string;
  sourceSlugs: Array<string>;
}

export function CreateAiHelpResponseFromJSON(json: any): CreateAiHelpResponse {
  return CreateAiHelpResponseFromJSONTyped(json, false);
}

export function CreateAiHelpResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiHelpResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'answer': json['answer'],
    'sourceSlugs': json['sourceSlugs'],
  };
}

export function CreateAiHelpResponseToJSON(value?: CreateAiHelpResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'answer': value.answer,
    'sourceSlugs': value.sourceSlugs,
  };
}

