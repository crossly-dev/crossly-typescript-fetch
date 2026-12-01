export interface CreateLookbookResponseDataBrand {
	colors: Array<string>;
	logoUrl?: string | null;
	headingFont: CreateLookbookResponseDataBrandHeadingFontEnum;
	bodyFont: CreateLookbookResponseDataBrandBodyFontEnum;
	shopName?: string | null;
}
export enum CreateLookbookResponseDataBrandHeadingFontEnum {
	System = 'system',
	Inter = 'inter',
	SpaceGrotesk = 'space-grotesk',
	Playfair = 'playfair',
	Cormorant = 'cormorant',
	ArchivoBlack = 'archivo-black',
	DmSerif = 'dm-serif',
	Syne = 'syne',
	Bebas = 'bebas',
	Caveat = 'caveat',
	Mono = 'mono',
	Serif = 'serif'
}/**
*/
export enum CreateLookbookResponseDataBrandBodyFontEnum {
	System = 'system',
	Inter = 'inter',
	SpaceGrotesk = 'space-grotesk',
	Playfair = 'playfair',
	Cormorant = 'cormorant',
	ArchivoBlack = 'archivo-black',
	DmSerif = 'dm-serif',
	Syne = 'syne',
	Bebas = 'bebas',
	Caveat = 'caveat',
	Mono = 'mono',
	Serif = 'serif'
}
export function CreateLookbookResponseDataBrandFromJSON(json: any): CreateLookbookResponseDataBrand {
	return CreateLookbookResponseDataBrandFromJSONTyped(json, false);
}
export function CreateLookbookResponseDataBrandFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookResponseDataBrand {
	if (json == null) return json;
	return {
		'colors': json['colors'],
		'logoUrl': json['logoUrl'] ?? undefined,
		'headingFont': json['headingFont'],
		'bodyFont': json['bodyFont'],
		'shopName': json['shopName'] ?? undefined,
	};
}
export function CreateLookbookResponseDataBrandToJSON(value?: CreateLookbookResponseDataBrand | null): any {
	if (value == null) return value;
	return {
		'colors': value.colors,
		'logoUrl': value.logoUrl,
		'headingFont': value.headingFont,
		'bodyFont': value.bodyFont,
		'shopName': value.shopName,
	};
}
