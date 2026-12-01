import { UpdateListingCustomResponseData, UpdateListingCustomResponseDataFromJSON, UpdateListingCustomResponseDataToJSON } from './UpdateListingCustomResponseData.ts';
export interface UpdateListingCustomResponse {
	data: UpdateListingCustomResponseData;
}
export function UpdateListingCustomResponseFromJSON(json: any): UpdateListingCustomResponse {
	return UpdateListingCustomResponseFromJSONTyped(json, false);
}
export function UpdateListingCustomResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingCustomResponse {
	if (json == null) return json;
	return {
		'data': UpdateListingCustomResponseDataFromJSON(json['data']),
	};
}
export function UpdateListingCustomResponseToJSON(value?: UpdateListingCustomResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateListingCustomResponseDataToJSON(value.data),
	};
}
