import { CreateStorefrontReviewSuggestReplyResponseData, CreateStorefrontReviewSuggestReplyResponseDataFromJSON, CreateStorefrontReviewSuggestReplyResponseDataToJSON } from './CreateStorefrontReviewSuggestReplyResponseData.ts';
export interface CreateStorefrontReviewSuggestReplyResponse {
	data: CreateStorefrontReviewSuggestReplyResponseData;
}
export function CreateStorefrontReviewSuggestReplyResponseFromJSON(json: any): CreateStorefrontReviewSuggestReplyResponse {
	return CreateStorefrontReviewSuggestReplyResponseFromJSONTyped(json, false);
}
export function CreateStorefrontReviewSuggestReplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontReviewSuggestReplyResponse {
	if (json == null) return json;
	return {
		'data': CreateStorefrontReviewSuggestReplyResponseDataFromJSON(json['data']),
	};
}
export function CreateStorefrontReviewSuggestReplyResponseToJSON(value?: CreateStorefrontReviewSuggestReplyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateStorefrontReviewSuggestReplyResponseDataToJSON(value.data),
	};
}
