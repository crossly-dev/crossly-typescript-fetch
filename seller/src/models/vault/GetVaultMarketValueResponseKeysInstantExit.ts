export interface GetVaultMarketValueResponseKeysInstantExit {
	bestBidCents?: number | null;
	shareOfMarkBps?: number | null;
	available: boolean;
	reason?: string | null;
}
export function GetVaultMarketValueResponseKeysInstantExitFromJSON(json: any): GetVaultMarketValueResponseKeysInstantExit {
	return GetVaultMarketValueResponseKeysInstantExitFromJSONTyped(json, false);
}
export function GetVaultMarketValueResponseKeysInstantExitFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketValueResponseKeysInstantExit {
	if (json == null) return json;
	return {
		'bestBidCents': json['bestBidCents'] ?? undefined,
		'shareOfMarkBps': json['shareOfMarkBps'] ?? undefined,
		'available': json['available'],
		'reason': json['reason'] ?? undefined,
	};
}
export function GetVaultMarketValueResponseKeysInstantExitToJSON(value?: GetVaultMarketValueResponseKeysInstantExit | null): any {
	if (value == null) return value;
	return {
		'bestBidCents': value.bestBidCents,
		'shareOfMarkBps': value.shareOfMarkBps,
		'available': value.available,
		'reason': value.reason,
	};
}
