import { GetPricingSettingResponseData, GetPricingSettingResponseDataFromJSON, GetPricingSettingResponseDataToJSON } from './GetPricingSettingResponseData.ts';
export interface GetPricingSettingResponse {
	data: GetPricingSettingResponseData;
}
export function GetPricingSettingResponseFromJSON(json: any): GetPricingSettingResponse {
	return GetPricingSettingResponseFromJSONTyped(json, false);
}
export function GetPricingSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPricingSettingResponse {
	if (json == null) return json;
	return {
		'data': GetPricingSettingResponseDataFromJSON(json['data']),
	};
}
export function GetPricingSettingResponseToJSON(value?: GetPricingSettingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetPricingSettingResponseDataToJSON(value.data),
	};
}
