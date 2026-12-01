export interface GetCreatorCollectionResponseDataDashboardDaily {
	day: string;
	sales: number;
	volumeWei: string;
}
export function GetCreatorCollectionResponseDataDashboardDailyFromJSON(json: any): GetCreatorCollectionResponseDataDashboardDaily {
	return GetCreatorCollectionResponseDataDashboardDailyFromJSONTyped(json, false);
}
export function GetCreatorCollectionResponseDataDashboardDailyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataDashboardDaily {
	if (json == null) return json;
	return {
		'day': json['day'],
		'sales': json['sales'],
		'volumeWei': json['volumeWei'],
	};
}
export function GetCreatorCollectionResponseDataDashboardDailyToJSON(value?: GetCreatorCollectionResponseDataDashboardDaily | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'sales': value.sales,
		'volumeWei': value.volumeWei,
	};
}
