export interface UpdateStorefrontRequestTheme {
	primaryColor?: string;
	accentColor?: string;
	backgroundColor?: string;
	textColor?: string;
	font?: UpdateStorefrontRequestThemeFontEnum;
	density?: UpdateStorefrontRequestThemeDensityEnum;
	buttonStyle?: UpdateStorefrontRequestThemeButtonStyleEnum;
}
export enum UpdateStorefrontRequestThemeFontEnum {
	System = 'system',
	Rounded = 'rounded',
	Display = 'display',
	Mono = 'mono',
	Serif = 'serif'
}/**
*/
export enum UpdateStorefrontRequestThemeDensityEnum {
	Compact = 'compact',
	Comfortable = 'comfortable',
	Spacious = 'spacious'
}/**
*/
export enum UpdateStorefrontRequestThemeButtonStyleEnum {
	Square = 'square',
	Pill = 'pill',
	Rounded = 'rounded'
}
export function UpdateStorefrontRequestThemeFromJSON(json: any): UpdateStorefrontRequestTheme {
	return UpdateStorefrontRequestThemeFromJSONTyped(json, false);
}
export function UpdateStorefrontRequestThemeFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontRequestTheme {
	if (json == null) return json;
	return {
		'primaryColor': json['primaryColor'] ?? undefined,
		'accentColor': json['accentColor'] ?? undefined,
		'backgroundColor': json['backgroundColor'] ?? undefined,
		'textColor': json['textColor'] ?? undefined,
		'font': json['font'] ?? undefined,
		'density': json['density'] ?? undefined,
		'buttonStyle': json['buttonStyle'] ?? undefined,
	};
}
export function UpdateStorefrontRequestThemeToJSON(value?: UpdateStorefrontRequestTheme | null): any {
	if (value == null) return value;
	return {
		'primaryColor': value.primaryColor,
		'accentColor': value.accentColor,
		'backgroundColor': value.backgroundColor,
		'textColor': value.textColor,
		'font': value.font,
		'density': value.density,
		'buttonStyle': value.buttonStyle,
	};
}
