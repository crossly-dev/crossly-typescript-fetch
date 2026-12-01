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
	if (json == null) return json;
	return {
		'tone': json['tone'] ?? undefined,
	};
}
export function CreateStorefrontReviewSuggestReplyRequestToJSON(value?: CreateStorefrontReviewSuggestReplyRequest | null): any {
	if (value == null) return value;
	return {
		'tone': value.tone,
	};
}
