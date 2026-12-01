export interface CreateDetectedEventEventRejectRequest {
	itemId?: string;
}
export function CreateDetectedEventEventRejectRequestFromJSON(json: any): CreateDetectedEventEventRejectRequest {
	return CreateDetectedEventEventRejectRequestFromJSONTyped(json, false);
}
export function CreateDetectedEventEventRejectRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventEventRejectRequest {
	if (json == null) return json;
	return {
		'itemId': json['itemId'] ?? undefined,
	};
}
export function CreateDetectedEventEventRejectRequestToJSON(value?: CreateDetectedEventEventRejectRequest | null): any {
	if (value == null) return value;
	return {
		'itemId': value.itemId,
	};
}
