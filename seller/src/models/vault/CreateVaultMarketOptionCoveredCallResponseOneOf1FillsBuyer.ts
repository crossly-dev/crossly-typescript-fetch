export interface CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyer {
	userId: string;
	holderAccountId?: string | null;
	orderId?: string | null;
	positionId: string;
	feeCents: number;
	variationCents: number;
}
export function CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyerFromJSON(json: any): CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyer {
	return CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyerFromJSONTyped(json, false);
}
export function CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyerFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyer {
	if (json == null) return json;
	return {
		'userId': json['userId'],
		'holderAccountId': json['holderAccountId'] ?? undefined,
		'orderId': json['orderId'] ?? undefined,
		'positionId': json['positionId'],
		'feeCents': json['feeCents'],
		'variationCents': json['variationCents'],
	};
}
export function CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyerToJSON(value?: CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyer | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'holderAccountId': value.holderAccountId,
		'orderId': value.orderId,
		'positionId': value.positionId,
		'feeCents': value.feeCents,
		'variationCents': value.variationCents,
	};
}
