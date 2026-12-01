import { UpdateWorldListingHoldersOnlyResponseData, UpdateWorldListingHoldersOnlyResponseDataFromJSON, UpdateWorldListingHoldersOnlyResponseDataToJSON } from './UpdateWorldListingHoldersOnlyResponseData.ts';
export interface UpdateWorldListingHoldersOnlyResponse {
	data: UpdateWorldListingHoldersOnlyResponseData;
}
export function UpdateWorldListingHoldersOnlyResponseFromJSON(json: any): UpdateWorldListingHoldersOnlyResponse {
	return UpdateWorldListingHoldersOnlyResponseFromJSONTyped(json, false);
}
export function UpdateWorldListingHoldersOnlyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldListingHoldersOnlyResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldListingHoldersOnlyResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldListingHoldersOnlyResponseToJSON(value?: UpdateWorldListingHoldersOnlyResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldListingHoldersOnlyResponseDataToJSON(value.data),
	};
}
