export interface UpdateWorldMatureRequest {
	showMature: boolean;
}
export function UpdateWorldMatureRequestFromJSON(json: any): UpdateWorldMatureRequest {
	return UpdateWorldMatureRequestFromJSONTyped(json, false);
}
export function UpdateWorldMatureRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldMatureRequest {
	if (json == null) return json;
	return {
		'showMature': json['showMature'],
	};
}
export function UpdateWorldMatureRequestToJSON(value?: UpdateWorldMatureRequest | null): any {
	if (value == null) return value;
	return {
		'showMature': value.showMature,
	};
}
