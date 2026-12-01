export interface UpdateVaultMarketAutoBuyRequestWants {
	bookKey: string;
	maxPriceCents?: number | null;
}
export function UpdateVaultMarketAutoBuyRequestWantsFromJSON(json: any): UpdateVaultMarketAutoBuyRequestWants {
	return UpdateVaultMarketAutoBuyRequestWantsFromJSONTyped(json, false);
}
export function UpdateVaultMarketAutoBuyRequestWantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketAutoBuyRequestWants {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'maxPriceCents': json['maxPriceCents'] ?? undefined,
	};
}
export function UpdateVaultMarketAutoBuyRequestWantsToJSON(value?: UpdateVaultMarketAutoBuyRequestWants | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'maxPriceCents': value.maxPriceCents,
	};
}
