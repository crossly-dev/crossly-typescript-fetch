import { exists, mapValues } from '../../runtime.ts';
export interface CreateAiEnhanceListingRequest {
  title: string;
  description: string;
  category?: string;
  brand?: string;
  condition?: string;
  imageBase64?: string;
}

export function CreateAiEnhanceListingRequestFromJSON(json: any): CreateAiEnhanceListingRequest {
  return CreateAiEnhanceListingRequestFromJSONTyped(json, false);
}

export function CreateAiEnhanceListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiEnhanceListingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'description': json['description'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'imageBase64': !exists(json, 'imageBase64') ? undefined : json['imageBase64'],
  };
}

export function CreateAiEnhanceListingRequestToJSON(value?: CreateAiEnhanceListingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'description': value.description,
    'category': value.category,
    'brand': value.brand,
    'condition': value.condition,
    'imageBase64': value.imageBase64,
  };
}

