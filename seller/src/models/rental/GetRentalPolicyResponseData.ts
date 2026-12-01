import { GetRentalPolicyResponseDataPayment, GetRentalPolicyResponseDataPaymentFromJSON, GetRentalPolicyResponseDataPaymentToJSON } from './GetRentalPolicyResponseDataPayment.ts';
import { GetRentalPolicyResponseDataReturn, GetRentalPolicyResponseDataReturnFromJSON, GetRentalPolicyResponseDataReturnToJSON } from './GetRentalPolicyResponseDataReturn.ts';
export interface GetRentalPolicyResponseData {
	_return: GetRentalPolicyResponseDataReturn;
	payment: GetRentalPolicyResponseDataPayment;
	/** The offer's own return text, when the seller wrote one: it overrides the policy's return line. */
	returnPolicyOverride?: string | null;
	/** What the renter reads as the return policy: the override, else the policy's line. */
	returnPolicyText?: string | null;
}
export function GetRentalPolicyResponseDataFromJSON(json: any): GetRentalPolicyResponseData {
	return GetRentalPolicyResponseDataFromJSONTyped(json, false);
}
export function GetRentalPolicyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalPolicyResponseData {
	if (json == null) return json;
	return {
		'_return': GetRentalPolicyResponseDataReturnFromJSON(json['return']),
		'payment': GetRentalPolicyResponseDataPaymentFromJSON(json['payment']),
		'returnPolicyOverride': json['returnPolicyOverride'] ?? undefined,
		'returnPolicyText': json['returnPolicyText'] ?? undefined,
	};
}
export function GetRentalPolicyResponseDataToJSON(value?: GetRentalPolicyResponseData | null): any {
	if (value == null) return value;
	return {
		'return': GetRentalPolicyResponseDataReturnToJSON(value._return),
		'payment': GetRentalPolicyResponseDataPaymentToJSON(value.payment),
		'returnPolicyOverride': value.returnPolicyOverride,
		'returnPolicyText': value.returnPolicyText,
	};
}
