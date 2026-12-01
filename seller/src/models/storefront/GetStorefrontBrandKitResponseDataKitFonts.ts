export interface GetStorefrontBrandKitResponseDataKitFonts {
	heading?: GetStorefrontBrandKitResponseDataKitFontsHeadingEnum;
	body?: GetStorefrontBrandKitResponseDataKitFontsBodyEnum;
}
export enum GetStorefrontBrandKitResponseDataKitFontsHeadingEnum {
	Inter = 'inter',
	DmSans = 'dm-sans',
	Manrope = 'manrope',
	Poppins = 'poppins',
	Montserrat = 'montserrat',
	SpaceGrotesk = 'space-grotesk',
	Playfair = 'playfair',
	Cormorant = 'cormorant',
	Fraunces = 'fraunces',
	LibreBaskerville = 'libre-baskerville',
	BebasNeue = 'bebas-neue',
	ArchivoBlack = 'archivo-black',
	JetbrainsMono = 'jetbrains-mono',
	DmSerif = 'dm-serif',
	Syne = 'syne',
	Caveat = 'caveat'
}/**
*/
export enum GetStorefrontBrandKitResponseDataKitFontsBodyEnum {
	Inter = 'inter',
	DmSans = 'dm-sans',
	Manrope = 'manrope',
	Poppins = 'poppins',
	Montserrat = 'montserrat',
	SpaceGrotesk = 'space-grotesk',
	Playfair = 'playfair',
	Cormorant = 'cormorant',
	Fraunces = 'fraunces',
	LibreBaskerville = 'libre-baskerville',
	BebasNeue = 'bebas-neue',
	ArchivoBlack = 'archivo-black',
	JetbrainsMono = 'jetbrains-mono',
	DmSerif = 'dm-serif',
	Syne = 'syne',
	Caveat = 'caveat'
}
export function GetStorefrontBrandKitResponseDataKitFontsFromJSON(json: any): GetStorefrontBrandKitResponseDataKitFonts {
	return GetStorefrontBrandKitResponseDataKitFontsFromJSONTyped(json, false);
}
export function GetStorefrontBrandKitResponseDataKitFontsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontBrandKitResponseDataKitFonts {
	if (json == null) return json;
	return {
		'heading': json['heading'] ?? undefined,
		'body': json['body'] ?? undefined,
	};
}
export function GetStorefrontBrandKitResponseDataKitFontsToJSON(value?: GetStorefrontBrandKitResponseDataKitFonts | null): any {
	if (value == null) return value;
	return {
		'heading': value.heading,
		'body': value.body,
	};
}
