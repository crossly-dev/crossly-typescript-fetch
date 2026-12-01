export interface UpdateStorefrontReviewRequest {
	hidden?: boolean;
	featured?: boolean;
}
export function UpdateStorefrontReviewRequestFromJSON(json: any): UpdateStorefrontReviewRequest {
	return UpdateStorefrontReviewRequestFromJSONTyped(json, false);
}
export function UpdateStorefrontReviewRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontReviewRequest {
	if (json == null) return json;
	return {
		'hidden': json['hidden'] ?? undefined,
		'featured': json['featured'] ?? undefined,
	};
}
export function UpdateStorefrontReviewRequestToJSON(value?: UpdateStorefrontReviewRequest | null): any {
	if (value == null) return value;
	return {
		'hidden': value.hidden,
		'featured': value.featured,
	};
}
