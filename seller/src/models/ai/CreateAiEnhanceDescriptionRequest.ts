import { exists, mapValues } from '../../runtime.ts';
export interface CreateAiEnhanceDescriptionRequest {
  title: string;
  description?: string;
  brand?: string;
  condition?: string;
  category?: string;
  platformStyle?: string;
  templateId?: string;
}

export function CreateAiEnhanceDescriptionRequestFromJSON(json: any): CreateAiEnhanceDescriptionRequest {
  return CreateAiEnhanceDescriptionRequestFromJSONTyped(json, false);
}

export function CreateAiEnhanceDescriptionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiEnhanceDescriptionRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'platformStyle': !exists(json, 'platformStyle') ? undefined : json['platformStyle'],
    'templateId': !exists(json, 'templateId') ? undefined : json['templateId'],
  };
}

export function CreateAiEnhanceDescriptionRequestToJSON(value?: CreateAiEnhanceDescriptionRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'description': value.description,
    'brand': value.brand,
    'condition': value.condition,
    'category': value.category,
    'platformStyle': value.platformStyle,
    'templateId': value.templateId,
  };
}

