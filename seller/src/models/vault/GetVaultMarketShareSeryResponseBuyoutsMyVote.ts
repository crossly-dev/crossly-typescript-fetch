export interface GetVaultMarketShareSeryResponseBuyoutsMyVote {
	shares: number;
	choice?: string | null;
}
export function GetVaultMarketShareSeryResponseBuyoutsMyVoteFromJSON(json: any): GetVaultMarketShareSeryResponseBuyoutsMyVote {
	return GetVaultMarketShareSeryResponseBuyoutsMyVoteFromJSONTyped(json, false);
}
export function GetVaultMarketShareSeryResponseBuyoutsMyVoteFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryResponseBuyoutsMyVote {
	if (json == null) return json;
	return {
		'shares': json['shares'],
		'choice': json['choice'] ?? undefined,
	};
}
export function GetVaultMarketShareSeryResponseBuyoutsMyVoteToJSON(value?: GetVaultMarketShareSeryResponseBuyoutsMyVote | null): any {
	if (value == null) return value;
	return {
		'shares': value.shares,
		'choice': value.choice,
	};
}
