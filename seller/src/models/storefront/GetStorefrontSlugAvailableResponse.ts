export interface GetStorefrontSlugAvailableResponse {
	slug: string;
	available: boolean;
	reason?: string | null;
}
export function GetStorefrontSlugAvailableResponseFromJSON(json: any): GetStorefrontSlugAvailableResponse {
	return GetStorefrontSlugAvailableResponseFromJSONTyped(json, false);
}
export function GetStorefrontSlugAvailableResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontSlugAvailableResponse {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'available': json['available'],
		'reason': json['reason'] ?? undefined,
	};
}
export function GetStorefrontSlugAvailableResponseToJSON(value?: GetStorefrontSlugAvailableResponse | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'available': value.available,
		'reason': value.reason,
	};
}
