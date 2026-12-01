export interface CreateSandboxSimulateRefundRequest {
	orderId: string;
	reason?: string;
	amount?: number;
}
export function CreateSandboxSimulateRefundRequestFromJSON(json: any): CreateSandboxSimulateRefundRequest {
	return CreateSandboxSimulateRefundRequestFromJSONTyped(json, false);
}
export function CreateSandboxSimulateRefundRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateRefundRequest {
	if (json == null) return json;
	return {
		'orderId': json['orderId'],
		'reason': json['reason'] ?? undefined,
		'amount': json['amount'] ?? undefined,
	};
}
export function CreateSandboxSimulateRefundRequestToJSON(value?: CreateSandboxSimulateRefundRequest | null): any {
	if (value == null) return value;
	return {
		'orderId': value.orderId,
		'reason': value.reason,
		'amount': value.amount,
	};
}
