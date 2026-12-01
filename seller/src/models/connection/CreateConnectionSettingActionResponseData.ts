import { GetConnectionSettingResponseData, GetConnectionSettingResponseDataFromJSON, GetConnectionSettingResponseDataToJSON } from './GetConnectionSettingResponseData.ts';
export interface CreateConnectionSettingActionResponseData {
	panel: GetConnectionSettingResponseData;
	result: { [key: string]: any; };
}
export function CreateConnectionSettingActionResponseDataFromJSON(json: any): CreateConnectionSettingActionResponseData {
	return CreateConnectionSettingActionResponseDataFromJSONTyped(json, false);
}
export function CreateConnectionSettingActionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionSettingActionResponseData {
	if (json == null) return json;
	return {
		'panel': GetConnectionSettingResponseDataFromJSON(json['panel']),
		'result': json['result'],
	};
}
export function CreateConnectionSettingActionResponseDataToJSON(value?: CreateConnectionSettingActionResponseData | null): any {
	if (value == null) return value;
	return {
		'panel': GetConnectionSettingResponseDataToJSON(value.panel),
		'result': value.result,
	};
}
