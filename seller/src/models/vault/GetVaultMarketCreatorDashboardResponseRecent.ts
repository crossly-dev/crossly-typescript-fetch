export interface GetVaultMarketCreatorDashboardResponseRecent {
	cents: number;
	status: string;
	at: string;
	paidAt?: string | null;
}
export function GetVaultMarketCreatorDashboardResponseRecentFromJSON(json: any): GetVaultMarketCreatorDashboardResponseRecent {
	return GetVaultMarketCreatorDashboardResponseRecentFromJSONTyped(json, false);
}
export function GetVaultMarketCreatorDashboardResponseRecentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCreatorDashboardResponseRecent {
	if (json == null) return json;
	return {
		'cents': json['cents'],
		'status': json['status'],
		'at': json['at'],
		'paidAt': json['paidAt'] ?? undefined,
	};
}
export function GetVaultMarketCreatorDashboardResponseRecentToJSON(value?: GetVaultMarketCreatorDashboardResponseRecent | null): any {
	if (value == null) return value;
	return {
		'cents': value.cents,
		'status': value.status,
		'at': value.at,
		'paidAt': value.paidAt,
	};
}
