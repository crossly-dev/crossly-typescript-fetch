import { UpdateBrandingEventSettingResponseData, UpdateBrandingEventSettingResponseDataFromJSON, UpdateBrandingEventSettingResponseDataToJSON } from './UpdateBrandingEventSettingResponseData.ts';
export interface UpdateBrandingEventSettingResponse {
	data: UpdateBrandingEventSettingResponseData;
}
export function UpdateBrandingEventSettingResponseFromJSON(json: any): UpdateBrandingEventSettingResponse {
	return UpdateBrandingEventSettingResponseFromJSONTyped(json, false);
}
export function UpdateBrandingEventSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBrandingEventSettingResponse {
	if (json == null) return json;
	return {
		'data': UpdateBrandingEventSettingResponseDataFromJSON(json['data']),
	};
}
export function UpdateBrandingEventSettingResponseToJSON(value?: UpdateBrandingEventSettingResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateBrandingEventSettingResponseDataToJSON(value.data),
	};
}
