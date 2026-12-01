export interface UpdateWorldStreetOwnedThemeResponseData {
	theme?: UpdateWorldStreetOwnedThemeResponseDataThemeEnum;
}
export enum UpdateWorldStreetOwnedThemeResponseDataThemeEnum {
	SneakerRow = 'sneaker-row',
	CardDistrict = 'card-district',
	VintageAlley = 'vintage-alley',
	VinylLane = 'vinyl-lane'
}
export function UpdateWorldStreetOwnedThemeResponseDataFromJSON(json: any): UpdateWorldStreetOwnedThemeResponseData {
	return UpdateWorldStreetOwnedThemeResponseDataFromJSONTyped(json, false);
}
export function UpdateWorldStreetOwnedThemeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldStreetOwnedThemeResponseData {
	if (json == null) return json;
	return {
		'theme': json['theme'] ?? undefined,
	};
}
export function UpdateWorldStreetOwnedThemeResponseDataToJSON(value?: UpdateWorldStreetOwnedThemeResponseData | null): any {
	if (value == null) return value;
	return {
		'theme': value.theme,
	};
}
