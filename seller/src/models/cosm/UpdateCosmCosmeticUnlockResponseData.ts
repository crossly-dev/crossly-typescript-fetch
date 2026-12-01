export interface UpdateCosmCosmeticUnlockResponseData {
	unlocksKey: any | null;
	unlocksValue: any | null;
}
export function UpdateCosmCosmeticUnlockResponseDataFromJSON(json: any): UpdateCosmCosmeticUnlockResponseData {
	return UpdateCosmCosmeticUnlockResponseDataFromJSONTyped(json, false);
}
export function UpdateCosmCosmeticUnlockResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateCosmCosmeticUnlockResponseData {
	if (json == null) return json;
	return {
		'unlocksKey': json['unlocksKey'],
		'unlocksValue': json['unlocksValue'],
	};
}
export function UpdateCosmCosmeticUnlockResponseDataToJSON(value?: UpdateCosmCosmeticUnlockResponseData | null): any {
	if (value == null) return value;
	return {
		'unlocksKey': value.unlocksKey,
		'unlocksValue': value.unlocksValue,
	};
}
