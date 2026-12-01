import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontReviewSuggestReplyResponseData,
  CreateStorefrontReviewSuggestReplyResponseDataFromJSON,
  CreateStorefrontReviewSuggestReplyResponseDataFromJSONTyped,
  CreateStorefrontReviewSuggestReplyResponseDataToJSON,
} from './CreateStorefrontReviewSuggestReplyResponseData.ts';

export interface CreateStorefrontReviewSuggestReplyResponse {
  data: CreateStorefrontReviewSuggestReplyResponseData;
}

export function CreateStorefrontReviewSuggestReplyResponseFromJSON(json: any): CreateStorefrontReviewSuggestReplyResponse {
  return CreateStorefrontReviewSuggestReplyResponseFromJSONTyped(json, false);
}

export function CreateStorefrontReviewSuggestReplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontReviewSuggestReplyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateStorefrontReviewSuggestReplyResponseDataFromJSON(json['data']),
  };
}

export function CreateStorefrontReviewSuggestReplyResponseToJSON(value?: CreateStorefrontReviewSuggestReplyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateStorefrontReviewSuggestReplyResponseDataToJSON(value.data),
  };
}

