export interface CreateOrderDisputeRequest {
	reason: string;
	platformCaseId?: string;
}
export function CreateOrderDisputeRequestFromJSON(json: any): CreateOrderDisputeRequest {
	return CreateOrderDisputeRequestFromJSONTyped(json, false);
}
export function CreateOrderDisputeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderDisputeRequest {
	if (json == null) return json;
	return {
		'reason': json['reason'],
		'platformCaseId': json['platformCaseId'] ?? undefined,
	};
}
export function CreateOrderDisputeRequestToJSON(value?: CreateOrderDisputeRequest | null): any {
	if (value == null) return value;
	return {
		'reason': value.reason,
		'platformCaseId': value.platformCaseId,
	};
}
