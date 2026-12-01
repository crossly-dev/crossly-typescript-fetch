export interface GetStorefrontResponseDataSocialLinks {
	facebook?: string | null;
	website?: string | null;
	x?: string | null;
	instagram?: string | null;
	tiktok?: string | null;
	youtube?: string | null;
	pinterest?: string | null;
}
export function GetStorefrontResponseDataSocialLinksFromJSON(json: any): GetStorefrontResponseDataSocialLinks {
	return GetStorefrontResponseDataSocialLinksFromJSONTyped(json, false);
}
export function GetStorefrontResponseDataSocialLinksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontResponseDataSocialLinks {
	if (json == null) return json;
	return {
		'facebook': json['facebook'] ?? undefined,
		'website': json['website'] ?? undefined,
		'x': json['x'] ?? undefined,
		'instagram': json['instagram'] ?? undefined,
		'tiktok': json['tiktok'] ?? undefined,
		'youtube': json['youtube'] ?? undefined,
		'pinterest': json['pinterest'] ?? undefined,
	};
}
export function GetStorefrontResponseDataSocialLinksToJSON(value?: GetStorefrontResponseDataSocialLinks | null): any {
	if (value == null) return value;
	return {
		'facebook': value.facebook,
		'website': value.website,
		'x': value.x,
		'instagram': value.instagram,
		'tiktok': value.tiktok,
		'youtube': value.youtube,
		'pinterest': value.pinterest,
	};
}
