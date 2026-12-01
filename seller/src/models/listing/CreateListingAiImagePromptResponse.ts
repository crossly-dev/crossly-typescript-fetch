import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingAiImagePromptResponse {
  prompt: string;
}

export function CreateListingAiImagePromptResponseFromJSON(json: any): CreateListingAiImagePromptResponse {
  return CreateListingAiImagePromptResponseFromJSONTyped(json, false);
}

export function CreateListingAiImagePromptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingAiImagePromptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'prompt': json['prompt'],
  };
}

export function CreateListingAiImagePromptResponseToJSON(value?: CreateListingAiImagePromptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'prompt': value.prompt,
  };
}

