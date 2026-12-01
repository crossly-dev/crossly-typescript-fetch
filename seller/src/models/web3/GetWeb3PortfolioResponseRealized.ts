export interface GetWeb3PortfolioResponseRealized {
	chain: string;
	contract: string;
	tokenId: string;
	name?: string | null;
	soldAt: string;
	marketplace: string;
	proceedsWei?: string | null;
	costWei?: string | null;
	acquiredAt?: string | null;
	gainWei?: string | null;
	proceedsUsd?: number | null;
	costUsd?: number | null;
	gainUsd?: number | null;
	txHash?: string | null;
}
export function GetWeb3PortfolioResponseRealizedFromJSON(json: any): GetWeb3PortfolioResponseRealized {
	return GetWeb3PortfolioResponseRealizedFromJSONTyped(json, false);
}
export function GetWeb3PortfolioResponseRealizedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3PortfolioResponseRealized {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'contract': json['contract'],
		'tokenId': json['tokenId'],
		'name': json['name'] ?? undefined,
		'soldAt': json['soldAt'],
		'marketplace': json['marketplace'],
		'proceedsWei': json['proceedsWei'] ?? undefined,
		'costWei': json['costWei'] ?? undefined,
		'acquiredAt': json['acquiredAt'] ?? undefined,
		'gainWei': json['gainWei'] ?? undefined,
		'proceedsUsd': json['proceedsUsd'] ?? undefined,
		'costUsd': json['costUsd'] ?? undefined,
		'gainUsd': json['gainUsd'] ?? undefined,
		'txHash': json['txHash'] ?? undefined,
	};
}
export function GetWeb3PortfolioResponseRealizedToJSON(value?: GetWeb3PortfolioResponseRealized | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'contract': value.contract,
		'tokenId': value.tokenId,
		'name': value.name,
		'soldAt': value.soldAt,
		'marketplace': value.marketplace,
		'proceedsWei': value.proceedsWei,
		'costWei': value.costWei,
		'acquiredAt': value.acquiredAt,
		'gainWei': value.gainWei,
		'proceedsUsd': value.proceedsUsd,
		'costUsd': value.costUsd,
		'gainUsd': value.gainUsd,
		'txHash': value.txHash,
	};
}
