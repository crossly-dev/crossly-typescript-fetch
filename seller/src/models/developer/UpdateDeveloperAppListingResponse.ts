import { UpdateDeveloperAppListingResponseData, UpdateDeveloperAppListingResponseDataFromJSON, UpdateDeveloperAppListingResponseDataToJSON } from './UpdateDeveloperAppListingResponseData.ts';
export interface UpdateDeveloperAppListingResponse {
	data: UpdateDeveloperAppListingResponseData;
}
export function UpdateDeveloperAppListingResponseFromJSON(json: any): UpdateDeveloperAppListingResponse {
	return UpdateDeveloperAppListingResponseFromJSONTyped(json, false);
}
export function UpdateDeveloperAppListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppListingResponse {
	if (json == null) return json;
	return {
		'data': UpdateDeveloperAppListingResponseDataFromJSON(json['data']),
	};
}
export function UpdateDeveloperAppListingResponseToJSON(value?: UpdateDeveloperAppListingResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateDeveloperAppListingResponseDataToJSON(value.data),
	};
}
