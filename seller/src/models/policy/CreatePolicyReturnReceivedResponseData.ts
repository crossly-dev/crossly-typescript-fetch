export interface CreatePolicyReturnReceivedResponseData {
	refundCents: number;
	storeCreditCents?: number | null;
}
export function CreatePolicyReturnReceivedResponseDataFromJSON(json: any): CreatePolicyReturnReceivedResponseData {
	return CreatePolicyReturnReceivedResponseDataFromJSONTyped(json, false);
}
export function CreatePolicyReturnReceivedResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePolicyReturnReceivedResponseData {
	if (json == null) return json;
	return {
		'refundCents': json['refundCents'],
		'storeCreditCents': json['storeCreditCents'] ?? undefined,
	};
}
export function CreatePolicyReturnReceivedResponseDataToJSON(value?: CreatePolicyReturnReceivedResponseData | null): any {
	if (value == null) return value;
	return {
		'refundCents': value.refundCents,
		'storeCreditCents': value.storeCreditCents,
	};
}
