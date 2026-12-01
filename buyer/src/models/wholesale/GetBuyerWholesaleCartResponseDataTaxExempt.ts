export interface GetBuyerWholesaleCartResponseDataTaxExempt {
	approved: boolean;
	status?: string | null;
}
export function GetBuyerWholesaleCartResponseDataTaxExemptFromJSON(json: any): GetBuyerWholesaleCartResponseDataTaxExempt {
	return GetBuyerWholesaleCartResponseDataTaxExemptFromJSONTyped(json, false);
}
export function GetBuyerWholesaleCartResponseDataTaxExemptFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleCartResponseDataTaxExempt {
	if (json == null) return json;
	return {
		'approved': json['approved'],
		'status': json['status'] ?? undefined,
	};
}
export function GetBuyerWholesaleCartResponseDataTaxExemptToJSON(value?: GetBuyerWholesaleCartResponseDataTaxExempt | null): any {
	if (value == null) return value;
	return {
		'approved': value.approved,
		'status': value.status,
	};
}
