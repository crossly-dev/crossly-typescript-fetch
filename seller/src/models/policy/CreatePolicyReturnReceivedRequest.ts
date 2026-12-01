export interface CreatePolicyReturnReceivedRequest {
	refundAs?: CreatePolicyReturnReceivedRequestRefundAsEnum;
}
export enum CreatePolicyReturnReceivedRequestRefundAsEnum {
	Card = 'card',
	StoreCredit = 'store_credit'
}
export function CreatePolicyReturnReceivedRequestFromJSON(json: any): CreatePolicyReturnReceivedRequest {
	return CreatePolicyReturnReceivedRequestFromJSONTyped(json, false);
}
export function CreatePolicyReturnReceivedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePolicyReturnReceivedRequest {
	if (json == null) return json;
	return {
		'refundAs': json['refundAs'] ?? undefined,
	};
}
export function CreatePolicyReturnReceivedRequestToJSON(value?: CreatePolicyReturnReceivedRequest | null): any {
	if (value == null) return value;
	return {
		'refundAs': value.refundAs,
	};
}
