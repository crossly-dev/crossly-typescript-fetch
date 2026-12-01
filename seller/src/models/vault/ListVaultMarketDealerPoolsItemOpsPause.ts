export interface ListVaultMarketDealerPoolsItemOpsPause {
	at: string;
	reason?: string | null;
}
export function ListVaultMarketDealerPoolsItemOpsPauseFromJSON(json: any): ListVaultMarketDealerPoolsItemOpsPause {
	return ListVaultMarketDealerPoolsItemOpsPauseFromJSONTyped(json, false);
}
export function ListVaultMarketDealerPoolsItemOpsPauseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketDealerPoolsItemOpsPause {
	if (json == null) return json;
	return {
		'at': json['at'],
		'reason': json['reason'] ?? undefined,
	};
}
export function ListVaultMarketDealerPoolsItemOpsPauseToJSON(value?: ListVaultMarketDealerPoolsItemOpsPause | null): any {
	if (value == null) return value;
	return {
		'at': value.at,
		'reason': value.reason,
	};
}
