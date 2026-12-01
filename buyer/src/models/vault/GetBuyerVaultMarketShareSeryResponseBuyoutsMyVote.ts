export interface GetBuyerVaultMarketShareSeryResponseBuyoutsMyVote {
	shares: number;
	choice?: string | null;
}
export function GetBuyerVaultMarketShareSeryResponseBuyoutsMyVoteFromJSON(json: any): GetBuyerVaultMarketShareSeryResponseBuyoutsMyVote {
	return GetBuyerVaultMarketShareSeryResponseBuyoutsMyVoteFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketShareSeryResponseBuyoutsMyVoteFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponseBuyoutsMyVote {
	if (json == null) return json;
	return {
		'shares': json['shares'],
		'choice': json['choice'] ?? undefined,
	};
}
export function GetBuyerVaultMarketShareSeryResponseBuyoutsMyVoteToJSON(value?: GetBuyerVaultMarketShareSeryResponseBuyoutsMyVote | null): any {
	if (value == null) return value;
	return {
		'shares': value.shares,
		'choice': value.choice,
	};
}
