export interface GetVaultMarketDigestPreviewResponseOffers {
	bookKey: string;
	name?: string | null;
	bestBidCents: number;
}
export function GetVaultMarketDigestPreviewResponseOffersFromJSON(json: any): GetVaultMarketDigestPreviewResponseOffers {
	return GetVaultMarketDigestPreviewResponseOffersFromJSONTyped(json, false);
}
export function GetVaultMarketDigestPreviewResponseOffersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDigestPreviewResponseOffers {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'name': json['name'] ?? undefined,
		'bestBidCents': json['bestBidCents'],
	};
}
export function GetVaultMarketDigestPreviewResponseOffersToJSON(value?: GetVaultMarketDigestPreviewResponseOffers | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'name': value.name,
		'bestBidCents': value.bestBidCents,
	};
}
