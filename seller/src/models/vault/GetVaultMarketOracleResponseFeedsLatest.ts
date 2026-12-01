export interface GetVaultMarketOracleResponseFeedsLatest {
	status: string;
	reason?: string | null;
	reasonText?: string | null;
	level?: number | null;
	confidenceBps?: number | null;
	stalenessSec?: number | null;
	at: string;
}
export function GetVaultMarketOracleResponseFeedsLatestFromJSON(json: any): GetVaultMarketOracleResponseFeedsLatest {
	return GetVaultMarketOracleResponseFeedsLatestFromJSONTyped(json, false);
}
export function GetVaultMarketOracleResponseFeedsLatestFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOracleResponseFeedsLatest {
	if (json == null) return json;
	return {
		'status': json['status'],
		'reason': json['reason'] ?? undefined,
		'reasonText': json['reasonText'] ?? undefined,
		'level': json['level'] ?? undefined,
		'confidenceBps': json['confidenceBps'] ?? undefined,
		'stalenessSec': json['stalenessSec'] ?? undefined,
		'at': json['at'],
	};
}
export function GetVaultMarketOracleResponseFeedsLatestToJSON(value?: GetVaultMarketOracleResponseFeedsLatest | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'reason': value.reason,
		'reasonText': value.reasonText,
		'level': value.level,
		'confidenceBps': value.confidenceBps,
		'stalenessSec': value.stalenessSec,
		'at': value.at,
	};
}
