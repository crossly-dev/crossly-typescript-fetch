export interface GetStoreCreditPolicyResponseData {
	/** Days newly issued credit lasts; null = never expires. */
	expiryDays?: number | null;
	/** Bonus on a return refunded as store credit, basis points (1000 = +10%). */
	returnBonusBps: number;
}
export function GetStoreCreditPolicyResponseDataFromJSON(json: any): GetStoreCreditPolicyResponseData {
	return GetStoreCreditPolicyResponseDataFromJSONTyped(json, false);
}
export function GetStoreCreditPolicyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoreCreditPolicyResponseData {
	if (json == null) return json;
	return {
		'expiryDays': json['expiryDays'] ?? undefined,
		'returnBonusBps': json['returnBonusBps'],
	};
}
export function GetStoreCreditPolicyResponseDataToJSON(value?: GetStoreCreditPolicyResponseData | null): any {
	if (value == null) return value;
	return {
		'expiryDays': value.expiryDays,
		'returnBonusBps': value.returnBonusBps,
	};
}
