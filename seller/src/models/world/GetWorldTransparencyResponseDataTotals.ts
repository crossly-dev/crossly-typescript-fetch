export interface GetWorldTransparencyResponseDataTotals {
	reports: number;
	actions: number;
	appeals: number;
}
export function GetWorldTransparencyResponseDataTotalsFromJSON(json: any): GetWorldTransparencyResponseDataTotals {
	return GetWorldTransparencyResponseDataTotalsFromJSONTyped(json, false);
}
export function GetWorldTransparencyResponseDataTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTransparencyResponseDataTotals {
	if (json == null) return json;
	return {
		'reports': json['reports'],
		'actions': json['actions'],
		'appeals': json['appeals'],
	};
}
export function GetWorldTransparencyResponseDataTotalsToJSON(value?: GetWorldTransparencyResponseDataTotals | null): any {
	if (value == null) return value;
	return {
		'reports': value.reports,
		'actions': value.actions,
		'appeals': value.appeals,
	};
}
