import { CreateConnectionSettingActionResponseData, CreateConnectionSettingActionResponseDataFromJSON, CreateConnectionSettingActionResponseDataToJSON } from './CreateConnectionSettingActionResponseData.ts';
export interface CreateConnectionSettingActionResponse {
	data: CreateConnectionSettingActionResponseData;
}
export function CreateConnectionSettingActionResponseFromJSON(json: any): CreateConnectionSettingActionResponse {
	return CreateConnectionSettingActionResponseFromJSONTyped(json, false);
}
export function CreateConnectionSettingActionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionSettingActionResponse {
	if (json == null) return json;
	return {
		'data': CreateConnectionSettingActionResponseDataFromJSON(json['data']),
	};
}
export function CreateConnectionSettingActionResponseToJSON(value?: CreateConnectionSettingActionResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateConnectionSettingActionResponseDataToJSON(value.data),
	};
}
