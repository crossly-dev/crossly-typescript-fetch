export interface CreateBuyerProtectionPlanCancelResponseData {
	refundCents: number;
}
export function CreateBuyerProtectionPlanCancelResponseDataFromJSON(json: any): CreateBuyerProtectionPlanCancelResponseData {
	return CreateBuyerProtectionPlanCancelResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerProtectionPlanCancelResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerProtectionPlanCancelResponseData {
	if (json == null) return json;
	return {
		'refundCents': json['refundCents'],
	};
}
export function CreateBuyerProtectionPlanCancelResponseDataToJSON(value?: CreateBuyerProtectionPlanCancelResponseData | null): any {
	if (value == null) return value;
	return {
		'refundCents': value.refundCents,
	};
}
