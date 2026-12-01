export interface CreateStorefrontReviewSuggestReplyResponseData {
	suggestions: Array<string>;
}
export function CreateStorefrontReviewSuggestReplyResponseDataFromJSON(json: any): CreateStorefrontReviewSuggestReplyResponseData {
	return CreateStorefrontReviewSuggestReplyResponseDataFromJSONTyped(json, false);
}
export function CreateStorefrontReviewSuggestReplyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontReviewSuggestReplyResponseData {
	if (json == null) return json;
	return {
		'suggestions': json['suggestions'],
	};
}
export function CreateStorefrontReviewSuggestReplyResponseDataToJSON(value?: CreateStorefrontReviewSuggestReplyResponseData | null): any {
	if (value == null) return value;
	return {
		'suggestions': value.suggestions,
	};
}
