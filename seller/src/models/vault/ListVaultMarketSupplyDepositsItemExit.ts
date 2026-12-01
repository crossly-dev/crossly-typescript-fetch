export interface ListVaultMarketSupplyDepositsItemExit {
	quality: string;
	asOf?: string | null;
	line: string;
	markCents?: number | null;
	bestBidCents?: number | null;
	/** The best bid as a share of the mark (bps). */
	shareOfMarkBps?: number | null;
	available: boolean;
	reason?: string | null;
}
export function ListVaultMarketSupplyDepositsItemExitFromJSON(json: any): ListVaultMarketSupplyDepositsItemExit {
	return ListVaultMarketSupplyDepositsItemExitFromJSONTyped(json, false);
}
export function ListVaultMarketSupplyDepositsItemExitFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSupplyDepositsItemExit {
	if (json == null) return json;
	return {
		'quality': json['quality'],
		'asOf': json['asOf'] ?? undefined,
		'line': json['line'],
		'markCents': json['markCents'] ?? undefined,
		'bestBidCents': json['bestBidCents'] ?? undefined,
		'shareOfMarkBps': json['shareOfMarkBps'] ?? undefined,
		'available': json['available'],
		'reason': json['reason'] ?? undefined,
	};
}
export function ListVaultMarketSupplyDepositsItemExitToJSON(value?: ListVaultMarketSupplyDepositsItemExit | null): any {
	if (value == null) return value;
	return {
		'quality': value.quality,
		'asOf': value.asOf,
		'line': value.line,
		'markCents': value.markCents,
		'bestBidCents': value.bestBidCents,
		'shareOfMarkBps': value.shareOfMarkBps,
		'available': value.available,
		'reason': value.reason,
	};
}
