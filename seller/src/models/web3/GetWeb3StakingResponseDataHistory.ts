export interface GetWeb3StakingResponseDataHistory {
	id: string;
	status: string;
	baseUnits: string;
	tierSlug: string;
	feeDiscountBps: number;
	earnBoostBps: number;
	stakedAt: string;
	unstakeRequestedAt?: string | null;
	unlocksAt?: string | null;
}
export function GetWeb3StakingResponseDataHistoryFromJSON(json: any): GetWeb3StakingResponseDataHistory {
	return GetWeb3StakingResponseDataHistoryFromJSONTyped(json, false);
}
export function GetWeb3StakingResponseDataHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3StakingResponseDataHistory {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'baseUnits': json['baseUnits'],
		'tierSlug': json['tierSlug'],
		'feeDiscountBps': json['feeDiscountBps'],
		'earnBoostBps': json['earnBoostBps'],
		'stakedAt': json['stakedAt'],
		'unstakeRequestedAt': json['unstakeRequestedAt'] ?? undefined,
		'unlocksAt': json['unlocksAt'] ?? undefined,
	};
}
export function GetWeb3StakingResponseDataHistoryToJSON(value?: GetWeb3StakingResponseDataHistory | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'baseUnits': value.baseUnits,
		'tierSlug': value.tierSlug,
		'feeDiscountBps': value.feeDiscountBps,
		'earnBoostBps': value.earnBoostBps,
		'stakedAt': value.stakedAt,
		'unstakeRequestedAt': value.unstakeRequestedAt,
		'unlocksAt': value.unlocksAt,
	};
}
