export interface CreateSandboxSimulateOrderCancelledRequest {
	orderId: string;
	reason?: string;
}
export function CreateSandboxSimulateOrderCancelledRequestFromJSON(json: any): CreateSandboxSimulateOrderCancelledRequest {
	return CreateSandboxSimulateOrderCancelledRequestFromJSONTyped(json, false);
}
export function CreateSandboxSimulateOrderCancelledRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateOrderCancelledRequest {
	if (json == null) return json;
	return {
		'orderId': json['orderId'],
		'reason': json['reason'] ?? undefined,
	};
}
export function CreateSandboxSimulateOrderCancelledRequestToJSON(value?: CreateSandboxSimulateOrderCancelledRequest | null): any {
	if (value == null) return value;
	return {
		'orderId': value.orderId,
		'reason': value.reason,
	};
}
