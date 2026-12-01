import { GetWorldChestResponseData, GetWorldChestResponseDataFromJSON, GetWorldChestResponseDataToJSON } from './GetWorldChestResponseData.ts';
export interface GetWorldChestResponse {
	data: GetWorldChestResponseData;
}
export function GetWorldChestResponseFromJSON(json: any): GetWorldChestResponse {
	return GetWorldChestResponseFromJSONTyped(json, false);
}
export function GetWorldChestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldChestResponse {
	if (json == null) return json;
	return {
		'data': GetWorldChestResponseDataFromJSON(json['data']),
	};
}
export function GetWorldChestResponseToJSON(value?: GetWorldChestResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldChestResponseDataToJSON(value.data),
	};
}
