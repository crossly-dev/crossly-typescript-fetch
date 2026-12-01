export interface UpdateWorldStreetOwnedThemeRequest {
	theme: string | null;
}
export function UpdateWorldStreetOwnedThemeRequestFromJSON(json: any): UpdateWorldStreetOwnedThemeRequest {
	return UpdateWorldStreetOwnedThemeRequestFromJSONTyped(json, false);
}
export function UpdateWorldStreetOwnedThemeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldStreetOwnedThemeRequest {
	if (json == null) return json;
	return {
		'theme': json['theme'],
	};
}
export function UpdateWorldStreetOwnedThemeRequestToJSON(value?: UpdateWorldStreetOwnedThemeRequest | null): any {
	if (value == null) return value;
	return {
		'theme': value.theme,
	};
}
