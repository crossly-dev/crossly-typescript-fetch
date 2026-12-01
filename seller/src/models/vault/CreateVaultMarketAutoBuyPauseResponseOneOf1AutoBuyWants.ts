export interface CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWants {
	id?: string | null;
	bookKey: string;
	name?: string | null;
	variantLabel?: string | null;
	imageUrl?: string | null;
	maxPriceCents?: number | null;
	bestAskCents?: number | null;
}
export function CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWantsFromJSON(json: any): CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWants {
	return CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWantsFromJSONTyped(json, false);
}
export function CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWants {
	if (json == null) return json;
	return {
		'id': json['id'] ?? undefined,
		'bookKey': json['bookKey'],
		'name': json['name'] ?? undefined,
		'variantLabel': json['variantLabel'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'maxPriceCents': json['maxPriceCents'] ?? undefined,
		'bestAskCents': json['bestAskCents'] ?? undefined,
	};
}
export function CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWantsToJSON(value?: CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWants | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'bookKey': value.bookKey,
		'name': value.name,
		'variantLabel': value.variantLabel,
		'imageUrl': value.imageUrl,
		'maxPriceCents': value.maxPriceCents,
		'bestAskCents': value.bestAskCents,
	};
}
