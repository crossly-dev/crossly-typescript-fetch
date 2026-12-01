import { exists, mapValues } from '../../runtime.ts';
export interface CreateAiGenerateListingRequest {
  imageUrls: Array<string>;
  brand?: string;
  category?: string;
  condition?: string;
  notes?: string;
  model?: string;
  templateId?: string;
}

export function CreateAiGenerateListingRequestFromJSON(json: any): CreateAiGenerateListingRequest {
  return CreateAiGenerateListingRequestFromJSONTyped(json, false);
}

export function CreateAiGenerateListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiGenerateListingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'imageUrls': json['imageUrls'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'model': !exists(json, 'model') ? undefined : json['model'],
    'templateId': !exists(json, 'templateId') ? undefined : json['templateId'],
  };
}

export function CreateAiGenerateListingRequestToJSON(value?: CreateAiGenerateListingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'imageUrls': value.imageUrls,
    'brand': value.brand,
    'category': value.category,
    'condition': value.condition,
    'notes': value.notes,
    'model': value.model,
    'templateId': value.templateId,
  };
}

