import { GetDeviceOverviewResponseData, GetDeviceOverviewResponseDataFromJSON, GetDeviceOverviewResponseDataToJSON } from './GetDeviceOverviewResponseData.ts';
export interface GetDeviceOverviewResponse {
	data: GetDeviceOverviewResponseData;
}
export function GetDeviceOverviewResponseFromJSON(json: any): GetDeviceOverviewResponse {
	return GetDeviceOverviewResponseFromJSONTyped(json, false);
}
export function GetDeviceOverviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceOverviewResponse {
	if (json == null) return json;
	return {
		'data': GetDeviceOverviewResponseDataFromJSON(json['data']),
	};
}
export function GetDeviceOverviewResponseToJSON(value?: GetDeviceOverviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetDeviceOverviewResponseDataToJSON(value.data),
	};
}
