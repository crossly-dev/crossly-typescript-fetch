export interface GetWorldTransparencyResponseDataReportsByReason {
	key: string;
	label: string;
	count: number;
}
export function GetWorldTransparencyResponseDataReportsByReasonFromJSON(json: any): GetWorldTransparencyResponseDataReportsByReason {
	return GetWorldTransparencyResponseDataReportsByReasonFromJSONTyped(json, false);
}
export function GetWorldTransparencyResponseDataReportsByReasonFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTransparencyResponseDataReportsByReason {
	if (json == null) return json;
	return {
		'key': json['key'],
		'label': json['label'],
		'count': json['count'],
	};
}
export function GetWorldTransparencyResponseDataReportsByReasonToJSON(value?: GetWorldTransparencyResponseDataReportsByReason | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
		'count': value.count,
	};
}
