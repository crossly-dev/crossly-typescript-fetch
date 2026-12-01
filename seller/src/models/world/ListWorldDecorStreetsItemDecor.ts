export interface ListWorldDecorStreetsItemDecor {
	lamp?: string | null;
	banner?: string | null;
	bannerColour?: ListWorldDecorStreetsItemDecorBannerColourEnum;
	paving?: string | null;
	arch?: string | null;
}
export enum ListWorldDecorStreetsItemDecorBannerColourEnum {
	Blue = 'blue',
	Green = 'green',
	Purple = 'purple',
	Red = 'red',
	Teal = 'teal',
	Cream = 'cream',
	Ink = 'ink',
	Amber = 'amber'
}
export function ListWorldDecorStreetsItemDecorFromJSON(json: any): ListWorldDecorStreetsItemDecor {
	return ListWorldDecorStreetsItemDecorFromJSONTyped(json, false);
}
export function ListWorldDecorStreetsItemDecorFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDecorStreetsItemDecor {
	if (json == null) return json;
	return {
		'lamp': json['lamp'] ?? undefined,
		'banner': json['banner'] ?? undefined,
		'bannerColour': json['bannerColour'] ?? undefined,
		'paving': json['paving'] ?? undefined,
		'arch': json['arch'] ?? undefined,
	};
}
export function ListWorldDecorStreetsItemDecorToJSON(value?: ListWorldDecorStreetsItemDecor | null): any {
	if (value == null) return value;
	return {
		'lamp': value.lamp,
		'banner': value.banner,
		'bannerColour': value.bannerColour,
		'paving': value.paving,
		'arch': value.arch,
	};
}
