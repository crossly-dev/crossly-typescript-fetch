import { exists, mapValues } from '../../runtime.ts';
export interface CreateAiEnhanceDescriptionResponse {
  enhancedDescription: string;
}

export function CreateAiEnhanceDescriptionResponseFromJSON(json: any): CreateAiEnhanceDescriptionResponse {
  return CreateAiEnhanceDescriptionResponseFromJSONTyped(json, false);
}

export function CreateAiEnhanceDescriptionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiEnhanceDescriptionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enhancedDescription': json['enhancedDescription'],
  };
}

export function CreateAiEnhanceDescriptionResponseToJSON(value?: CreateAiEnhanceDescriptionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enhancedDescription': value.enhancedDescription,
  };
}

