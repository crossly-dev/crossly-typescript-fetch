export interface StorefrontResponse3DataDraftThemeRadius {
	card: number;
	button: number;
	input: number;
	image: number;
}
export function StorefrontResponse3DataDraftThemeRadiusFromJSON(json: any): StorefrontResponse3DataDraftThemeRadius {
	return StorefrontResponse3DataDraftThemeRadiusFromJSONTyped(json, false);
}
export function StorefrontResponse3DataDraftThemeRadiusFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse3DataDraftThemeRadius {
	if (json == null) return json;
	return {
		'card': json['card'],
		'button': json['button'],
		'input': json['input'],
		'image': json['image'],
	};
}
export function StorefrontResponse3DataDraftThemeRadiusToJSON(value?: StorefrontResponse3DataDraftThemeRadius | null): any {
	if (value == null) return value;
	return {
		'card': value.card,
		'button': value.button,
		'input': value.input,
		'image': value.image,
	};
}
