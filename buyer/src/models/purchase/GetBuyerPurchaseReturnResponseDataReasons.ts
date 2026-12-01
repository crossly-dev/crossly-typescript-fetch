export interface GetBuyerPurchaseReturnResponseDataReasons {
	reason: string;
	eligible: boolean;
	why?: string | null;
	deadline?: string | null;
}
export function GetBuyerPurchaseReturnResponseDataReasonsFromJSON(json: any): GetBuyerPurchaseReturnResponseDataReasons {
	return GetBuyerPurchaseReturnResponseDataReasonsFromJSONTyped(json, false);
}
export function GetBuyerPurchaseReturnResponseDataReasonsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPurchaseReturnResponseDataReasons {
	if (json == null) return json;
	return {
		'reason': json['reason'],
		'eligible': json['eligible'],
		'why': json['why'] ?? undefined,
		'deadline': json['deadline'] ?? undefined,
	};
}
export function GetBuyerPurchaseReturnResponseDataReasonsToJSON(value?: GetBuyerPurchaseReturnResponseDataReasons | null): any {
	if (value == null) return value;
	return {
		'reason': value.reason,
		'eligible': value.eligible,
		'why': value.why,
		'deadline': value.deadline,
	};
}
