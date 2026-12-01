/** The owner's decor (shared street-decor.ts): lamps, banners, paving, arch. Empty = the street's own look. */
export interface GetSpatialStreetResponseDataDecor {
	lamp?: string | null;
	banner?: string | null;
	bannerColour?: GetSpatialStreetResponseDataDecorBannerColourEnum;
	paving?: string | null;
	arch?: string | null;
}
export enum GetSpatialStreetResponseDataDecorBannerColourEnum {
	Blue = 'blue',
	Green = 'green',
	Purple = 'purple',
	Red = 'red',
	Teal = 'teal',
	Cream = 'cream',
	Ink = 'ink',
	Amber = 'amber'
}
export function GetSpatialStreetResponseDataDecorFromJSON(json: any): GetSpatialStreetResponseDataDecor {
	return GetSpatialStreetResponseDataDecorFromJSONTyped(json, false);
}
export function GetSpatialStreetResponseDataDecorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetResponseDataDecor {
	if (json == null) return json;
	return {
		'lamp': json['lamp'] ?? undefined,
		'banner': json['banner'] ?? undefined,
		'bannerColour': json['bannerColour'] ?? undefined,
		'paving': json['paving'] ?? undefined,
		'arch': json['arch'] ?? undefined,
	};
}
export function GetSpatialStreetResponseDataDecorToJSON(value?: GetSpatialStreetResponseDataDecor | null): any {
	if (value == null) return value;
	return {
		'lamp': value.lamp,
		'banner': value.banner,
		'bannerColour': value.bannerColour,
		'paving': value.paving,
		'arch': value.arch,
	};
}
