import { GetProfileResponseData, GetProfileResponseDataFromJSON, GetProfileResponseDataToJSON } from './GetProfileResponseData.ts';
export interface GetProfileResponse {
	data: GetProfileResponseData;
}
export function GetProfileResponseFromJSON(json: any): GetProfileResponse {
	return GetProfileResponseFromJSONTyped(json, false);
}
export function GetProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileResponse {
	if (json == null) return json;
	return {
		'data': GetProfileResponseDataFromJSON(json['data']),
	};
}
export function GetProfileResponseToJSON(value?: GetProfileResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetProfileResponseDataToJSON(value.data),
	};
}
