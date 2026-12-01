import { UpdateWorldStreetOwnedThemeResponseData, UpdateWorldStreetOwnedThemeResponseDataFromJSON, UpdateWorldStreetOwnedThemeResponseDataToJSON } from './UpdateWorldStreetOwnedThemeResponseData.ts';
export interface UpdateWorldStreetOwnedThemeResponse {
	data: UpdateWorldStreetOwnedThemeResponseData;
}
export function UpdateWorldStreetOwnedThemeResponseFromJSON(json: any): UpdateWorldStreetOwnedThemeResponse {
	return UpdateWorldStreetOwnedThemeResponseFromJSONTyped(json, false);
}
export function UpdateWorldStreetOwnedThemeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldStreetOwnedThemeResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldStreetOwnedThemeResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldStreetOwnedThemeResponseToJSON(value?: UpdateWorldStreetOwnedThemeResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldStreetOwnedThemeResponseDataToJSON(value.data),
	};
}
