export interface GetAppEarningResponseSummary {
	availableCents: number;
	pendingCents: number;
	paidCents: number;
	lifetimeCents: number;
}
export function GetAppEarningResponseSummaryFromJSON(json: any): GetAppEarningResponseSummary {
	return GetAppEarningResponseSummaryFromJSONTyped(json, false);
}
export function GetAppEarningResponseSummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAppEarningResponseSummary {
	if (json == null) return json;
	return {
		'availableCents': json['availableCents'],
		'pendingCents': json['pendingCents'],
		'paidCents': json['paidCents'],
		'lifetimeCents': json['lifetimeCents'],
	};
}
export function GetAppEarningResponseSummaryToJSON(value?: GetAppEarningResponseSummary | null): any {
	if (value == null) return value;
	return {
		'availableCents': value.availableCents,
		'pendingCents': value.pendingCents,
		'paidCents': value.paidCents,
		'lifetimeCents': value.lifetimeCents,
	};
}
