export interface GetBuyerVaultMarketShareBasketResponseMineMembers {
	seriesId: string;
	shares: number;
	weightNowBps: number;
	targetBps: number;
}
export function GetBuyerVaultMarketShareBasketResponseMineMembersFromJSON(json: any): GetBuyerVaultMarketShareBasketResponseMineMembers {
	return GetBuyerVaultMarketShareBasketResponseMineMembersFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketShareBasketResponseMineMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareBasketResponseMineMembers {
	if (json == null) return json;
	return {
		'seriesId': json['seriesId'],
		'shares': json['shares'],
		'weightNowBps': json['weightNowBps'],
		'targetBps': json['targetBps'],
	};
}
export function GetBuyerVaultMarketShareBasketResponseMineMembersToJSON(value?: GetBuyerVaultMarketShareBasketResponseMineMembers | null): any {
	if (value == null) return value;
	return {
		'seriesId': value.seriesId,
		'shares': value.shares,
		'weightNowBps': value.weightNowBps,
		'targetBps': value.targetBps,
	};
}
