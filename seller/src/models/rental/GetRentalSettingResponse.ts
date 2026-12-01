import { GetRentalSettingResponseData, GetRentalSettingResponseDataFromJSON, GetRentalSettingResponseDataToJSON } from './GetRentalSettingResponseData.ts';
export interface GetRentalSettingResponse {
	data: GetRentalSettingResponseData;
}
export function GetRentalSettingResponseFromJSON(json: any): GetRentalSettingResponse {
	return GetRentalSettingResponseFromJSONTyped(json, false);
}
export function GetRentalSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalSettingResponse {
	if (json == null) return json;
	return {
		'data': GetRentalSettingResponseDataFromJSON(json['data']),
	};
}
export function GetRentalSettingResponseToJSON(value?: GetRentalSettingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetRentalSettingResponseDataToJSON(value.data),
	};
}
