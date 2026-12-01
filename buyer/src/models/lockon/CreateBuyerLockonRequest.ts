export interface CreateBuyerLockonRequest {
	sessionId: string;
}
export function CreateBuyerLockonRequestFromJSON(json: any): CreateBuyerLockonRequest {
	return CreateBuyerLockonRequestFromJSONTyped(json, false);
}
export function CreateBuyerLockonRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLockonRequest {
	if (json == null) return json;
	return {
		'sessionId': json['sessionId'],
	};
}
export function CreateBuyerLockonRequestToJSON(value?: CreateBuyerLockonRequest | null): any {
	if (value == null) return value;
	return {
		'sessionId': value.sessionId,
	};
}
