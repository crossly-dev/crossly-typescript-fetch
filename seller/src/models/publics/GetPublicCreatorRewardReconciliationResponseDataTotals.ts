export interface GetPublicCreatorRewardReconciliationResponseDataTotals {
	months: number;
	fundedCents: number;
	paidCents: number;
	carriedOverCents: number;
	allReconciled: boolean;
}
export function GetPublicCreatorRewardReconciliationResponseDataTotalsFromJSON(json: any): GetPublicCreatorRewardReconciliationResponseDataTotals {
	return GetPublicCreatorRewardReconciliationResponseDataTotalsFromJSONTyped(json, false);
}
export function GetPublicCreatorRewardReconciliationResponseDataTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPublicCreatorRewardReconciliationResponseDataTotals {
	if (json == null) return json;
	return {
		'months': json['months'],
		'fundedCents': json['fundedCents'],
		'paidCents': json['paidCents'],
		'carriedOverCents': json['carriedOverCents'],
		'allReconciled': json['allReconciled'],
	};
}
export function GetPublicCreatorRewardReconciliationResponseDataTotalsToJSON(value?: GetPublicCreatorRewardReconciliationResponseDataTotals | null): any {
	if (value == null) return value;
	return {
		'months': value.months,
		'fundedCents': value.fundedCents,
		'paidCents': value.paidCents,
		'carriedOverCents': value.carriedOverCents,
		'allReconciled': value.allReconciled,
	};
}
