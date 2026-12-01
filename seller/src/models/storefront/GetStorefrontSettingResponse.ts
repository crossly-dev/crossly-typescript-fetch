import { exists } from '../../runtime.ts';
import { UpdateStorefrontSettingResponseData, UpdateStorefrontSettingResponseDataFromJSON, UpdateStorefrontSettingResponseDataToJSON } from './UpdateStorefrontSettingResponseData.ts';
export interface GetStorefrontSettingResponse {
	data?: UpdateStorefrontSettingResponseData | null;
}
export function GetStorefrontSettingResponseFromJSON(json: any): GetStorefrontSettingResponse {
	return GetStorefrontSettingResponseFromJSONTyped(json, false);
}
export function GetStorefrontSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontSettingResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : UpdateStorefrontSettingResponseDataFromJSON(json['data']),
	};
}
export function GetStorefrontSettingResponseToJSON(value?: GetStorefrontSettingResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateStorefrontSettingResponseDataToJSON(value.data),
	};
}
