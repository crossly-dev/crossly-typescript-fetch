import { exists, mapValues } from '../../runtime.ts';
export interface CreateAiEnhanceTitleRequest {
  title: string;
  brand?: string;
  category?: string;
  templateId?: string;
}

export function CreateAiEnhanceTitleRequestFromJSON(json: any): CreateAiEnhanceTitleRequest {
  return CreateAiEnhanceTitleRequestFromJSONTyped(json, false);
}

export function CreateAiEnhanceTitleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiEnhanceTitleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'templateId': !exists(json, 'templateId') ? undefined : json['templateId'],
  };
}

export function CreateAiEnhanceTitleRequestToJSON(value?: CreateAiEnhanceTitleRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'brand': value.brand,
    'category': value.category,
    'templateId': value.templateId,
  };
}

