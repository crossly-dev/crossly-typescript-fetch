export interface GetCreatorCollectionResponseDataDashboardHolders {
	owners?: number | null;
	top: Array<{ [key: string]: any; }>;
}
export function GetCreatorCollectionResponseDataDashboardHoldersFromJSON(json: any): GetCreatorCollectionResponseDataDashboardHolders {
	return GetCreatorCollectionResponseDataDashboardHoldersFromJSONTyped(json, false);
}
export function GetCreatorCollectionResponseDataDashboardHoldersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataDashboardHolders {
	if (json == null) return json;
	return {
		'owners': json['owners'] ?? undefined,
		'top': json['top'],
	};
}
export function GetCreatorCollectionResponseDataDashboardHoldersToJSON(value?: GetCreatorCollectionResponseDataDashboardHolders | null): any {
	if (value == null) return value;
	return {
		'owners': value.owners,
		'top': value.top,
	};
}
