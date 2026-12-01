import { UpdateListingPlatformListingResponseData, UpdateListingPlatformListingResponseDataFromJSON, UpdateListingPlatformListingResponseDataToJSON } from './UpdateListingPlatformListingResponseData.ts';
export interface UpdateListingPlatformListingResponse {
	data: UpdateListingPlatformListingResponseData;
}
export function UpdateListingPlatformListingResponseFromJSON(json: any): UpdateListingPlatformListingResponse {
	return UpdateListingPlatformListingResponseFromJSONTyped(json, false);
}
export function UpdateListingPlatformListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingPlatformListingResponse {
	if (json == null) return json;
	return {
		'data': UpdateListingPlatformListingResponseDataFromJSON(json['data']),
	};
}
export function UpdateListingPlatformListingResponseToJSON(value?: UpdateListingPlatformListingResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateListingPlatformListingResponseDataToJSON(value.data),
	};
}
