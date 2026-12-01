import { exists, mapValues } from '../../runtime.ts';
export interface CreateAiEnhanceTitleResponse {
  enhancedTitle: string;
}

export function CreateAiEnhanceTitleResponseFromJSON(json: any): CreateAiEnhanceTitleResponse {
  return CreateAiEnhanceTitleResponseFromJSONTyped(json, false);
}

export function CreateAiEnhanceTitleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiEnhanceTitleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enhancedTitle': json['enhancedTitle'],
  };
}

export function CreateAiEnhanceTitleResponseToJSON(value?: CreateAiEnhanceTitleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enhancedTitle': value.enhancedTitle,
  };
}

