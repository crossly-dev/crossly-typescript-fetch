import { UpdateDeveloperAppProfileResponseData, UpdateDeveloperAppProfileResponseDataFromJSON, UpdateDeveloperAppProfileResponseDataToJSON } from './UpdateDeveloperAppProfileResponseData.ts';
export interface UpdateDeveloperAppProfileResponse {
	data: UpdateDeveloperAppProfileResponseData;
}
export function UpdateDeveloperAppProfileResponseFromJSON(json: any): UpdateDeveloperAppProfileResponse {
	return UpdateDeveloperAppProfileResponseFromJSONTyped(json, false);
}
export function UpdateDeveloperAppProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppProfileResponse {
	if (json == null) return json;
	return {
		'data': UpdateDeveloperAppProfileResponseDataFromJSON(json['data']),
	};
}
export function UpdateDeveloperAppProfileResponseToJSON(value?: UpdateDeveloperAppProfileResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateDeveloperAppProfileResponseDataToJSON(value.data),
	};
}
