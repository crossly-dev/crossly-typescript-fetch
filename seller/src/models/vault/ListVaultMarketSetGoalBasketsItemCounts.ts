export interface ListVaultMarketSetGoalBasketsItemCounts {
	working: number;
	filled: number;
	cancelled: number;
	rejected: number;
}
export function ListVaultMarketSetGoalBasketsItemCountsFromJSON(json: any): ListVaultMarketSetGoalBasketsItemCounts {
	return ListVaultMarketSetGoalBasketsItemCountsFromJSONTyped(json, false);
}
export function ListVaultMarketSetGoalBasketsItemCountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSetGoalBasketsItemCounts {
	if (json == null) return json;
	return {
		'working': json['working'],
		'filled': json['filled'],
		'cancelled': json['cancelled'],
		'rejected': json['rejected'],
	};
}
export function ListVaultMarketSetGoalBasketsItemCountsToJSON(value?: ListVaultMarketSetGoalBasketsItemCounts | null): any {
	if (value == null) return value;
	return {
		'working': value.working,
		'filled': value.filled,
		'cancelled': value.cancelled,
		'rejected': value.rejected,
	};
}
