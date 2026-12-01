export interface ListVaultMarketOpeningItemEarlyAccessYou {
	allowed: boolean;
	at?: string | null;
}
export function ListVaultMarketOpeningItemEarlyAccessYouFromJSON(json: any): ListVaultMarketOpeningItemEarlyAccessYou {
	return ListVaultMarketOpeningItemEarlyAccessYouFromJSONTyped(json, false);
}
export function ListVaultMarketOpeningItemEarlyAccessYouFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOpeningItemEarlyAccessYou {
	if (json == null) return json;
	return {
		'allowed': json['allowed'],
		'at': json['at'] ?? undefined,
	};
}
export function ListVaultMarketOpeningItemEarlyAccessYouToJSON(value?: ListVaultMarketOpeningItemEarlyAccessYou | null): any {
	if (value == null) return value;
	return {
		'allowed': value.allowed,
		'at': value.at,
	};
}
