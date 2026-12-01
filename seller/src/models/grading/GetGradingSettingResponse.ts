import { GetGradingSettingResponseData, GetGradingSettingResponseDataFromJSON, GetGradingSettingResponseDataToJSON } from './GetGradingSettingResponseData.ts';
export interface GetGradingSettingResponse {
	data: GetGradingSettingResponseData;
}
export function GetGradingSettingResponseFromJSON(json: any): GetGradingSettingResponse {
	return GetGradingSettingResponseFromJSONTyped(json, false);
}
export function GetGradingSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGradingSettingResponse {
	if (json == null) return json;
	return {
		'data': GetGradingSettingResponseDataFromJSON(json['data']),
	};
}
export function GetGradingSettingResponseToJSON(value?: GetGradingSettingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetGradingSettingResponseDataToJSON(value.data),
	};
}
