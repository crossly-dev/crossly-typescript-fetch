import { GetStorefrontConsignmentSettingResponseData, GetStorefrontConsignmentSettingResponseDataFromJSON, GetStorefrontConsignmentSettingResponseDataToJSON } from './GetStorefrontConsignmentSettingResponseData.ts';
export interface GetStorefrontConsignmentSettingResponse {
	data: GetStorefrontConsignmentSettingResponseData;
}
export function GetStorefrontConsignmentSettingResponseFromJSON(json: any): GetStorefrontConsignmentSettingResponse {
	return GetStorefrontConsignmentSettingResponseFromJSONTyped(json, false);
}
export function GetStorefrontConsignmentSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontConsignmentSettingResponse {
	if (json == null) return json;
	return {
		'data': GetStorefrontConsignmentSettingResponseDataFromJSON(json['data']),
	};
}
export function GetStorefrontConsignmentSettingResponseToJSON(value?: GetStorefrontConsignmentSettingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetStorefrontConsignmentSettingResponseDataToJSON(value.data),
	};
}
