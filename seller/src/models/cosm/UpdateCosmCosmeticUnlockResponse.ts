import { UpdateCosmCosmeticUnlockResponseData, UpdateCosmCosmeticUnlockResponseDataFromJSON, UpdateCosmCosmeticUnlockResponseDataToJSON } from './UpdateCosmCosmeticUnlockResponseData.ts';
export interface UpdateCosmCosmeticUnlockResponse {
	data: UpdateCosmCosmeticUnlockResponseData;
}
export function UpdateCosmCosmeticUnlockResponseFromJSON(json: any): UpdateCosmCosmeticUnlockResponse {
	return UpdateCosmCosmeticUnlockResponseFromJSONTyped(json, false);
}
export function UpdateCosmCosmeticUnlockResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateCosmCosmeticUnlockResponse {
	if (json == null) return json;
	return {
		'data': UpdateCosmCosmeticUnlockResponseDataFromJSON(json['data']),
	};
}
export function UpdateCosmCosmeticUnlockResponseToJSON(value?: UpdateCosmCosmeticUnlockResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateCosmCosmeticUnlockResponseDataToJSON(value.data),
	};
}
