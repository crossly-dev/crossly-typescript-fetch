export interface GetStorefrontResponseDataTheme {
	primaryColor?: string | null;
	accentColor?: string | null;
	backgroundColor?: string | null;
	textColor?: string | null;
	font?: GetStorefrontResponseDataThemeFontEnum;
	density?: GetStorefrontResponseDataThemeDensityEnum;
	buttonStyle?: GetStorefrontResponseDataThemeButtonStyleEnum;
}
export enum GetStorefrontResponseDataThemeFontEnum {
	System = 'system',
	Rounded = 'rounded',
	Display = 'display',
	Mono = 'mono',
	Serif = 'serif'
}/**
*/
export enum GetStorefrontResponseDataThemeDensityEnum {
	Compact = 'compact',
	Comfortable = 'comfortable',
	Spacious = 'spacious'
}/**
*/
export enum GetStorefrontResponseDataThemeButtonStyleEnum {
	Square = 'square',
	Pill = 'pill',
	Rounded = 'rounded'
}
export function GetStorefrontResponseDataThemeFromJSON(json: any): GetStorefrontResponseDataTheme {
	return GetStorefrontResponseDataThemeFromJSONTyped(json, false);
}
export function GetStorefrontResponseDataThemeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontResponseDataTheme {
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
export function GetStorefrontResponseDataThemeToJSON(value?: GetStorefrontResponseDataTheme | null): any {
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
