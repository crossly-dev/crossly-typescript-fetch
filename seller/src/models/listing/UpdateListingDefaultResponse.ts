import { UpdateListingDefaultResponseData, UpdateListingDefaultResponseDataFromJSON, UpdateListingDefaultResponseDataToJSON } from './UpdateListingDefaultResponseData.ts';
export interface UpdateListingDefaultResponse {
	data: UpdateListingDefaultResponseData;
}
export function UpdateListingDefaultResponseFromJSON(json: any): UpdateListingDefaultResponse {
	return UpdateListingDefaultResponseFromJSONTyped(json, false);
}
export function UpdateListingDefaultResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingDefaultResponse {
	if (json == null) return json;
	return {
		'data': UpdateListingDefaultResponseDataFromJSON(json['data']),
	};
}
export function UpdateListingDefaultResponseToJSON(value?: UpdateListingDefaultResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateListingDefaultResponseDataToJSON(value.data),
	};
}
