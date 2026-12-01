export interface GetBuyerVaultMarketShareSeryResponseMySubscriptions {
	id: string;
	shares: number;
	amountCents: number;
	status: string;
	createdAt: string;
}
export function GetBuyerVaultMarketShareSeryResponseMySubscriptionsFromJSON(json: any): GetBuyerVaultMarketShareSeryResponseMySubscriptions {
	return GetBuyerVaultMarketShareSeryResponseMySubscriptionsFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketShareSeryResponseMySubscriptionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponseMySubscriptions {
	if (json == null) return json;
	return {
		'id': json['id'],
		'shares': json['shares'],
		'amountCents': json['amountCents'],
		'status': json['status'],
		'createdAt': json['createdAt'],
	};
}
export function GetBuyerVaultMarketShareSeryResponseMySubscriptionsToJSON(value?: GetBuyerVaultMarketShareSeryResponseMySubscriptions | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'shares': value.shares,
		'amountCents': value.amountCents,
		'status': value.status,
		'createdAt': value.createdAt,
	};
}
