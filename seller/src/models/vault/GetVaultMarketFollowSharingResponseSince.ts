export interface GetVaultMarketFollowSharingResponseSince {
	deposits?: string | null;
	sales?: string | null;
	hallLoans?: string | null;
	orders?: string | null;
	leaderboard?: string | null;
}
export function GetVaultMarketFollowSharingResponseSinceFromJSON(json: any): GetVaultMarketFollowSharingResponseSince {
	return GetVaultMarketFollowSharingResponseSinceFromJSONTyped(json, false);
}
export function GetVaultMarketFollowSharingResponseSinceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketFollowSharingResponseSince {
	if (json == null) return json;
	return {
		'deposits': json['deposits'] ?? undefined,
		'sales': json['sales'] ?? undefined,
		'hallLoans': json['hallLoans'] ?? undefined,
		'orders': json['orders'] ?? undefined,
		'leaderboard': json['leaderboard'] ?? undefined,
	};
}
export function GetVaultMarketFollowSharingResponseSinceToJSON(value?: GetVaultMarketFollowSharingResponseSince | null): any {
	if (value == null) return value;
	return {
		'deposits': value.deposits,
		'sales': value.sales,
		'hallLoans': value.hallLoans,
		'orders': value.orders,
		'leaderboard': value.leaderboard,
	};
}
