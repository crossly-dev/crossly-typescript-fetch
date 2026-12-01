export interface CreateDetectedEventEventConfirmRequest {
	itemId?: string;
	actions?: Array<{ [key: string]: any; }>;
}
export function CreateDetectedEventEventConfirmRequestFromJSON(json: any): CreateDetectedEventEventConfirmRequest {
	return CreateDetectedEventEventConfirmRequestFromJSONTyped(json, false);
}
export function CreateDetectedEventEventConfirmRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventEventConfirmRequest {
	if (json == null) return json;
	return {
		'itemId': json['itemId'] ?? undefined,
		'actions': json['actions'] ?? undefined,
	};
}
export function CreateDetectedEventEventConfirmRequestToJSON(value?: CreateDetectedEventEventConfirmRequest | null): any {
	if (value == null) return value;
	return {
		'itemId': value.itemId,
		'actions': value.actions,
	};
}
