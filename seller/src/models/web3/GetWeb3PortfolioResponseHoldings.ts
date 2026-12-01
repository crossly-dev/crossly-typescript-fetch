export interface GetWeb3PortfolioResponseHoldings {
	chain: string;
	contract: string;
	tokenId: string;
	name?: string | null;
	collectionName?: string | null;
	imageUrl?: string | null;
	valueWei?: string | null;
	valuedBy?: GetWeb3PortfolioResponseHoldingsValuedByEnum;
	valueUsd?: number | null;
	costWei?: string | null;
	costUsd?: number | null;
	acquiredAt?: string | null;
}
export enum GetWeb3PortfolioResponseHoldingsValuedByEnum {
	Floor = 'floor',
	AvgSale = 'avg_sale',
	LastSale = 'last_sale'
}
export function GetWeb3PortfolioResponseHoldingsFromJSON(json: any): GetWeb3PortfolioResponseHoldings {
	return GetWeb3PortfolioResponseHoldingsFromJSONTyped(json, false);
}
export function GetWeb3PortfolioResponseHoldingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3PortfolioResponseHoldings {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'contract': json['contract'],
		'tokenId': json['tokenId'],
		'name': json['name'] ?? undefined,
		'collectionName': json['collectionName'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'valueWei': json['valueWei'] ?? undefined,
		'valuedBy': json['valuedBy'] ?? undefined,
		'valueUsd': json['valueUsd'] ?? undefined,
		'costWei': json['costWei'] ?? undefined,
		'costUsd': json['costUsd'] ?? undefined,
		'acquiredAt': json['acquiredAt'] ?? undefined,
	};
}
export function GetWeb3PortfolioResponseHoldingsToJSON(value?: GetWeb3PortfolioResponseHoldings | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'contract': value.contract,
		'tokenId': value.tokenId,
		'name': value.name,
		'collectionName': value.collectionName,
		'imageUrl': value.imageUrl,
		'valueWei': value.valueWei,
		'valuedBy': value.valuedBy,
		'valueUsd': value.valueUsd,
		'costWei': value.costWei,
		'costUsd': value.costUsd,
		'acquiredAt': value.acquiredAt,
	};
}
