export interface GetStorefrontBrandKitResponseDataKitColors {
	primary?: string | null;
	paper?: string | null;
	accent?: string | null;
	ink?: string | null;
}
export function GetStorefrontBrandKitResponseDataKitColorsFromJSON(json: any): GetStorefrontBrandKitResponseDataKitColors {
	return GetStorefrontBrandKitResponseDataKitColorsFromJSONTyped(json, false);
}
export function GetStorefrontBrandKitResponseDataKitColorsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontBrandKitResponseDataKitColors {
	if (json == null) return json;
	return {
		'primary': json['primary'] ?? undefined,
		'paper': json['paper'] ?? undefined,
		'accent': json['accent'] ?? undefined,
		'ink': json['ink'] ?? undefined,
	};
}
export function GetStorefrontBrandKitResponseDataKitColorsToJSON(value?: GetStorefrontBrandKitResponseDataKitColors | null): any {
	if (value == null) return value;
	return {
		'primary': value.primary,
		'paper': value.paper,
		'accent': value.accent,
		'ink': value.ink,
	};
}
