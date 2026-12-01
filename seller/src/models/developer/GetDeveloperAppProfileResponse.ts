import { GetDeveloperAppProfileResponseData, GetDeveloperAppProfileResponseDataFromJSON, GetDeveloperAppProfileResponseDataToJSON } from './GetDeveloperAppProfileResponseData.ts';
export interface GetDeveloperAppProfileResponse {
	data: GetDeveloperAppProfileResponseData;
}
export function GetDeveloperAppProfileResponseFromJSON(json: any): GetDeveloperAppProfileResponse {
	return GetDeveloperAppProfileResponseFromJSONTyped(json, false);
}
export function GetDeveloperAppProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppProfileResponse {
	if (json == null) return json;
	return {
		'data': GetDeveloperAppProfileResponseDataFromJSON(json['data']),
	};
}
export function GetDeveloperAppProfileResponseToJSON(value?: GetDeveloperAppProfileResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetDeveloperAppProfileResponseDataToJSON(value.data),
	};
}
