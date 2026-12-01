export interface CreateStorefrontSitePostRequest {
	slug?: string;
	content?: any | null;
}
export function CreateStorefrontSitePostRequestFromJSON(json: any): CreateStorefrontSitePostRequest {
	return CreateStorefrontSitePostRequestFromJSONTyped(json, false);
}
export function CreateStorefrontSitePostRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSitePostRequest {
	if (json == null) return json;
	return {
		'slug': json['slug'] ?? undefined,
		'content': json['content'] ?? undefined,
	};
}
export function CreateStorefrontSitePostRequestToJSON(value?: CreateStorefrontSitePostRequest | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'content': value.content,
	};
}
