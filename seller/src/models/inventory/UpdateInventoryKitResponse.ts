import { UpdateInventoryKitResponseData, UpdateInventoryKitResponseDataFromJSON, UpdateInventoryKitResponseDataToJSON } from './UpdateInventoryKitResponseData.ts';
export interface UpdateInventoryKitResponse {
	data: UpdateInventoryKitResponseData;
}
export function UpdateInventoryKitResponseFromJSON(json: any): UpdateInventoryKitResponse {
	return UpdateInventoryKitResponseFromJSONTyped(json, false);
}
export function UpdateInventoryKitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInventoryKitResponse {
	if (json == null) return json;
	return {
		'data': UpdateInventoryKitResponseDataFromJSON(json['data']),
	};
}
export function UpdateInventoryKitResponseToJSON(value?: UpdateInventoryKitResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateInventoryKitResponseDataToJSON(value.data),
	};
}
