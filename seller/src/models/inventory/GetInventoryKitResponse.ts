import { GetInventoryKitResponseData, GetInventoryKitResponseDataFromJSON, GetInventoryKitResponseDataToJSON } from './GetInventoryKitResponseData.ts';
export interface GetInventoryKitResponse {
	data: GetInventoryKitResponseData;
}
export function GetInventoryKitResponseFromJSON(json: any): GetInventoryKitResponse {
	return GetInventoryKitResponseFromJSONTyped(json, false);
}
export function GetInventoryKitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryKitResponse {
	if (json == null) return json;
	return {
		'data': GetInventoryKitResponseDataFromJSON(json['data']),
	};
}
export function GetInventoryKitResponseToJSON(value?: GetInventoryKitResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetInventoryKitResponseDataToJSON(value.data),
	};
}
