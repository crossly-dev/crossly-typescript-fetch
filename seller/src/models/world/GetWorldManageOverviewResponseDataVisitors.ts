export interface GetWorldManageOverviewResponseDataVisitors {
	days: number;
	viewers: number;
	looks: number;
	inspects: number;
	checkouts: number;
	sales: number;
	revenueCents: number;
}
export function GetWorldManageOverviewResponseDataVisitorsFromJSON(json: any): GetWorldManageOverviewResponseDataVisitors {
	return GetWorldManageOverviewResponseDataVisitorsFromJSONTyped(json, false);
}
export function GetWorldManageOverviewResponseDataVisitorsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageOverviewResponseDataVisitors {
	if (json == null) return json;
	return {
		'days': json['days'],
		'viewers': json['viewers'],
		'looks': json['looks'],
		'inspects': json['inspects'],
		'checkouts': json['checkouts'],
		'sales': json['sales'],
		'revenueCents': json['revenueCents'],
	};
}
export function GetWorldManageOverviewResponseDataVisitorsToJSON(value?: GetWorldManageOverviewResponseDataVisitors | null): any {
	if (value == null) return value;
	return {
		'days': value.days,
		'viewers': value.viewers,
		'looks': value.looks,
		'inspects': value.inspects,
		'checkouts': value.checkouts,
		'sales': value.sales,
		'revenueCents': value.revenueCents,
	};
}
