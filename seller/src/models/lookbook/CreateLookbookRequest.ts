import { exists, mapValues } from '../../runtime.ts';
export interface CreateLookbookRequest {
  title: string;
  description?: string | null;
  templateId?: string;
  isPublished?: boolean;
}

export function CreateLookbookRequestFromJSON(json: any): CreateLookbookRequest {
  return CreateLookbookRequestFromJSONTyped(json, false);
}

export function CreateLookbookRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'templateId': !exists(json, 'templateId') ? undefined : json['templateId'],
    'isPublished': !exists(json, 'isPublished') ? undefined : json['isPublished'],
  };
}

export function CreateLookbookRequestToJSON(value?: CreateLookbookRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'description': value.description,
    'templateId': value.templateId,
    'isPublished': value.isPublished,
  };
}

