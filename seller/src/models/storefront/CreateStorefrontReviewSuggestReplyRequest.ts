import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontReviewSuggestReplyRequest {
  tone?: CreateStorefrontReviewSuggestReplyRequestToneEnum;
}

export enum CreateStorefrontReviewSuggestReplyRequestToneEnum {
  Minimal = 'minimal',
  Friendly = 'friendly',
  Professional = 'professional',
  Playful = 'playful'
}

export function CreateStorefrontReviewSuggestReplyRequestFromJSON(json: any): CreateStorefrontReviewSuggestReplyRequest {
  return CreateStorefrontReviewSuggestReplyRequestFromJSONTyped(json, false);
}

export function CreateStorefrontReviewSuggestReplyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontReviewSuggestReplyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tone': !exists(json, 'tone') ? undefined : json['tone'],
  };
}

export function CreateStorefrontReviewSuggestReplyRequestToJSON(value?: CreateStorefrontReviewSuggestReplyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tone': value.tone,
  };
}

