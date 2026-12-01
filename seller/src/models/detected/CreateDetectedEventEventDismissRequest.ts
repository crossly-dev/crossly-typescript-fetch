export interface CreateDetectedEventEventDismissRequest {
	reason?: string;
}
export function CreateDetectedEventEventDismissRequestFromJSON(json: any): CreateDetectedEventEventDismissRequest {
	return CreateDetectedEventEventDismissRequestFromJSONTyped(json, false);
}
export function CreateDetectedEventEventDismissRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventEventDismissRequest {
	if (json == null) return json;
	return {
		'reason': json['reason'] ?? undefined,
	};
}
export function CreateDetectedEventEventDismissRequestToJSON(value?: CreateDetectedEventEventDismissRequest | null): any {
	if (value == null) return value;
	return {
		'reason': value.reason,
	};
}
