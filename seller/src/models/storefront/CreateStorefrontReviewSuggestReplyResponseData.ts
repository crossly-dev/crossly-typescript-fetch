import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontReviewSuggestReplyResponseData {
  suggestions: Array<string>;
}

export function CreateStorefrontReviewSuggestReplyResponseDataFromJSON(json: any): CreateStorefrontReviewSuggestReplyResponseData {
  return CreateStorefrontReviewSuggestReplyResponseDataFromJSONTyped(json, false);
}

export function CreateStorefrontReviewSuggestReplyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontReviewSuggestReplyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'suggestions': json['suggestions'],
  };
}

export function CreateStorefrontReviewSuggestReplyResponseDataToJSON(value?: CreateStorefrontReviewSuggestReplyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'suggestions': value.suggestions,
  };
}

