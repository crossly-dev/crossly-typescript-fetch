export interface CreateStorefrontReviewImportRequest {
	platform?: CreateStorefrontReviewImportRequestPlatformEnum;
}
export enum CreateStorefrontReviewImportRequestPlatformEnum {
	Ebay = 'ebay',
	Etsy = 'etsy'
}
export function CreateStorefrontReviewImportRequestFromJSON(json: any): CreateStorefrontReviewImportRequest {
	return CreateStorefrontReviewImportRequestFromJSONTyped(json, false);
}
export function CreateStorefrontReviewImportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontReviewImportRequest {
	if (json == null) return json;
	return {
		'platform': json['platform'] ?? undefined,
	};
}
export function CreateStorefrontReviewImportRequestToJSON(value?: CreateStorefrontReviewImportRequest | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
	};
}
