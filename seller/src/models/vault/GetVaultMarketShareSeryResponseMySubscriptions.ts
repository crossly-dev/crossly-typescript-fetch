export interface GetVaultMarketShareSeryResponseMySubscriptions {
	id: string;
	shares: number;
	amountCents: number;
	status: string;
	createdAt: string;
}
export function GetVaultMarketShareSeryResponseMySubscriptionsFromJSON(json: any): GetVaultMarketShareSeryResponseMySubscriptions {
	return GetVaultMarketShareSeryResponseMySubscriptionsFromJSONTyped(json, false);
}
export function GetVaultMarketShareSeryResponseMySubscriptionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryResponseMySubscriptions {
	if (json == null) return json;
	return {
		'id': json['id'],
		'shares': json['shares'],
		'amountCents': json['amountCents'],
		'status': json['status'],
		'createdAt': json['createdAt'],
	};
}
export function GetVaultMarketShareSeryResponseMySubscriptionsToJSON(value?: GetVaultMarketShareSeryResponseMySubscriptions | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'shares': value.shares,
		'amountCents': value.amountCents,
		'status': value.status,
		'createdAt': value.createdAt,
	};
}
