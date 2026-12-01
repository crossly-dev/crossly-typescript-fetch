export interface CreateBuyerAgentSessionActResponsePayment {
	status: string;
	clientSecret?: string | null;
	paymentIntentId?: string | null;
}
export function CreateBuyerAgentSessionActResponsePaymentFromJSON(json: any): CreateBuyerAgentSessionActResponsePayment {
	return CreateBuyerAgentSessionActResponsePaymentFromJSONTyped(json, false);
}
export function CreateBuyerAgentSessionActResponsePaymentFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionActResponsePayment {
	if (json == null) return json;
	return {
		'status': json['status'],
		'clientSecret': json['clientSecret'] ?? undefined,
		'paymentIntentId': json['paymentIntentId'] ?? undefined,
	};
}
export function CreateBuyerAgentSessionActResponsePaymentToJSON(value?: CreateBuyerAgentSessionActResponsePayment | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'clientSecret': value.clientSecret,
		'paymentIntentId': value.paymentIntentId,
	};
}
