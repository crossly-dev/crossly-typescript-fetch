export interface UpdateSkuPresetDefaultRequest {
	presetId: string | null;
}
export function UpdateSkuPresetDefaultRequestFromJSON(json: any): UpdateSkuPresetDefaultRequest {
	return UpdateSkuPresetDefaultRequestFromJSONTyped(json, false);
}
export function UpdateSkuPresetDefaultRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSkuPresetDefaultRequest {
	if (json == null) return json;
	return {
		'presetId': json['presetId'],
	};
}
export function UpdateSkuPresetDefaultRequestToJSON(value?: UpdateSkuPresetDefaultRequest | null): any {
	if (value == null) return value;
	return {
		'presetId': value.presetId,
	};
}
