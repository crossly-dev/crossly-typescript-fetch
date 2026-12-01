export interface GetVaultMarketWorthResponseInstantExit {
	available: boolean;
	bestBidCents?: number | null;
	shareOfMarkBps?: number | null;
	unitsAtBest: number;
	dealerBid: boolean;
	floorBps: number;
	reason?: string | null;
}
export function GetVaultMarketWorthResponseInstantExitFromJSON(json: any): GetVaultMarketWorthResponseInstantExit {
	return GetVaultMarketWorthResponseInstantExitFromJSONTyped(json, false);
}
export function GetVaultMarketWorthResponseInstantExitFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorthResponseInstantExit {
	if (json == null) return json;
	return {
		'available': json['available'],
		'bestBidCents': json['bestBidCents'] ?? undefined,
		'shareOfMarkBps': json['shareOfMarkBps'] ?? undefined,
		'unitsAtBest': json['unitsAtBest'],
		'dealerBid': json['dealerBid'],
		'floorBps': json['floorBps'],
		'reason': json['reason'] ?? undefined,
	};
}
export function GetVaultMarketWorthResponseInstantExitToJSON(value?: GetVaultMarketWorthResponseInstantExit | null): any {
	if (value == null) return value;
	return {
		'available': value.available,
		'bestBidCents': value.bestBidCents,
		'shareOfMarkBps': value.shareOfMarkBps,
		'unitsAtBest': value.unitsAtBest,
		'dealerBid': value.dealerBid,
		'floorBps': value.floorBps,
		'reason': value.reason,
	};
}
