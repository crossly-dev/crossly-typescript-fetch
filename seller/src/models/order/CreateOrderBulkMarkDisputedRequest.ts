export interface CreateOrderBulkMarkDisputedRequest {
	orderIds: Array<string>;
	reason: string;
}
export function CreateOrderBulkMarkDisputedRequestFromJSON(json: any): CreateOrderBulkMarkDisputedRequest {
	return CreateOrderBulkMarkDisputedRequestFromJSONTyped(json, false);
}
export function CreateOrderBulkMarkDisputedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkMarkDisputedRequest {
	if (json == null) return json;
	return {
		'orderIds': json['orderIds'],
		'reason': json['reason'],
	};
}
export function CreateOrderBulkMarkDisputedRequestToJSON(value?: CreateOrderBulkMarkDisputedRequest | null): any {
	if (value == null) return value;
	return {
		'orderIds': value.orderIds,
		'reason': value.reason,
	};
}
