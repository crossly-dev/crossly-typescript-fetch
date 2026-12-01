import { exists, mapValues } from '../../runtime.ts';
export interface GetListingDefaultResponseDataAiTemplates {
  id: string;
  name: string;
  prompt: string;
}

export function GetListingDefaultResponseDataAiTemplatesFromJSON(json: any): GetListingDefaultResponseDataAiTemplates {
  return GetListingDefaultResponseDataAiTemplatesFromJSONTyped(json, false);
}

export function GetListingDefaultResponseDataAiTemplatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingDefaultResponseDataAiTemplates {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'prompt': json['prompt'],
  };
}

export function GetListingDefaultResponseDataAiTemplatesToJSON(value?: GetListingDefaultResponseDataAiTemplates | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'prompt': value.prompt,
  };
}

