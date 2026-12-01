export interface CreateShopLimitRequestRequest {
	listings?: number | null;
	valueCents?: number | null;
	reason: string;
}
export function CreateShopLimitRequestRequestFromJSON(json: any): CreateShopLimitRequestRequest {
	return CreateShopLimitRequestRequestFromJSONTyped(json, false);
}
export function CreateShopLimitRequestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateShopLimitRequestRequest {
	if (json == null) return json;
	return {
		'listings': json['listings'] ?? undefined,
		'valueCents': json['valueCents'] ?? undefined,
		'reason': json['reason'],
	};
}
export function CreateShopLimitRequestRequestToJSON(value?: CreateShopLimitRequestRequest | null): any {
	if (value == null) return value;
	return {
		'listings': value.listings,
		'valueCents': value.valueCents,
		'reason': value.reason,
	};
}
