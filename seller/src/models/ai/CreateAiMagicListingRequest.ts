import { exists, mapValues } from '../../runtime.ts';
export interface CreateAiMagicListingRequest {
  imagesBase64: Array<string>;
  brandHint?: string;
  conditionHint?: string;
}

export function CreateAiMagicListingRequestFromJSON(json: any): CreateAiMagicListingRequest {
  return CreateAiMagicListingRequestFromJSONTyped(json, false);
}

export function CreateAiMagicListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiMagicListingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'imagesBase64': json['imagesBase64'],
    'brandHint': !exists(json, 'brandHint') ? undefined : json['brandHint'],
    'conditionHint': !exists(json, 'conditionHint') ? undefined : json['conditionHint'],
  };
}

export function CreateAiMagicListingRequestToJSON(value?: CreateAiMagicListingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'imagesBase64': value.imagesBase64,
    'brandHint': value.brandHint,
    'conditionHint': value.conditionHint,
  };
}

