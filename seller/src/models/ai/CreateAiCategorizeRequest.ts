import { exists, mapValues } from '../../runtime.ts';
export interface CreateAiCategorizeRequest {
  imageUrl: string;
}

export function CreateAiCategorizeRequestFromJSON(json: any): CreateAiCategorizeRequest {
  return CreateAiCategorizeRequestFromJSONTyped(json, false);
}

export function CreateAiCategorizeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiCategorizeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'imageUrl': json['imageUrl'],
  };
}

export function CreateAiCategorizeRequestToJSON(value?: CreateAiCategorizeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'imageUrl': value.imageUrl,
  };
}

