export interface GetWorldGamePackageResponseDataStatsReports {
	open: number;
	total: number;
}
export function GetWorldGamePackageResponseDataStatsReportsFromJSON(json: any): GetWorldGamePackageResponseDataStatsReports {
	return GetWorldGamePackageResponseDataStatsReportsFromJSONTyped(json, false);
}
export function GetWorldGamePackageResponseDataStatsReportsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGamePackageResponseDataStatsReports {
	if (json == null) return json;
	return {
		'open': json['open'],
		'total': json['total'],
	};
}
export function GetWorldGamePackageResponseDataStatsReportsToJSON(value?: GetWorldGamePackageResponseDataStatsReports | null): any {
	if (value == null) return value;
	return {
		'open': value.open,
		'total': value.total,
	};
}
