export interface CreateOrderCancelRequest {
	reason?: string;
	/** Already cancelled on the marketplace itself: record it in Crossly, send nothing. */
	recordOnly?: boolean;
}
export function CreateOrderCancelRequestFromJSON(json: any): CreateOrderCancelRequest {
	return CreateOrderCancelRequestFromJSONTyped(json, false);
}
export function CreateOrderCancelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderCancelRequest {
	if (json == null) return json;
	return {
		'reason': json['reason'] ?? undefined,
		'recordOnly': json['recordOnly'] ?? undefined,
	};
}
export function CreateOrderCancelRequestToJSON(value?: CreateOrderCancelRequest | null): any {
	if (value == null) return value;
	return {
		'reason': value.reason,
		'recordOnly': value.recordOnly,
	};
}
