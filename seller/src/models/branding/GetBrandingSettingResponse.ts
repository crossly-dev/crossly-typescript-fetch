import { GetBrandingSettingResponseData, GetBrandingSettingResponseDataFromJSON, GetBrandingSettingResponseDataToJSON } from './GetBrandingSettingResponseData.ts';
export interface GetBrandingSettingResponse {
	data: GetBrandingSettingResponseData;
}
export function GetBrandingSettingResponseFromJSON(json: any): GetBrandingSettingResponse {
	return GetBrandingSettingResponseFromJSONTyped(json, false);
}
export function GetBrandingSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingSettingResponse {
	if (json == null) return json;
	return {
		'data': GetBrandingSettingResponseDataFromJSON(json['data']),
	};
}
export function GetBrandingSettingResponseToJSON(value?: GetBrandingSettingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBrandingSettingResponseDataToJSON(value.data),
	};
}
