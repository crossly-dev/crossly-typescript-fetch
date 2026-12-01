import { GetInventoryLabelPrintSettingResponseData, GetInventoryLabelPrintSettingResponseDataFromJSON, GetInventoryLabelPrintSettingResponseDataToJSON } from './GetInventoryLabelPrintSettingResponseData.ts';
export interface GetInventoryLabelPrintSettingResponse {
	data: GetInventoryLabelPrintSettingResponseData;
}
export function GetInventoryLabelPrintSettingResponseFromJSON(json: any): GetInventoryLabelPrintSettingResponse {
	return GetInventoryLabelPrintSettingResponseFromJSONTyped(json, false);
}
export function GetInventoryLabelPrintSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryLabelPrintSettingResponse {
	if (json == null) return json;
	return {
		'data': GetInventoryLabelPrintSettingResponseDataFromJSON(json['data']),
	};
}
export function GetInventoryLabelPrintSettingResponseToJSON(value?: GetInventoryLabelPrintSettingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetInventoryLabelPrintSettingResponseDataToJSON(value.data),
	};
}
