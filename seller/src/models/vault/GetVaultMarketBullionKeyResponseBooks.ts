export interface GetVaultMarketBullionKeyResponseBooks {
	bookKey: string;
	variantId: string;
	condition: string;
	gradeKey?: string | null;
	name?: string | null;
	label?: string | null;
	vaultUnits: number;
	bestBidCents?: number | null;
	bestAskCents?: number | null;
	/** The book's mark: built from the order book only (spot never sets it). */
	markCents?: number | null;
	markQuality: string;
}
export function GetVaultMarketBullionKeyResponseBooksFromJSON(json: any): GetVaultMarketBullionKeyResponseBooks {
	return GetVaultMarketBullionKeyResponseBooksFromJSONTyped(json, false);
}
export function GetVaultMarketBullionKeyResponseBooksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketBullionKeyResponseBooks {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'variantId': json['variantId'],
		'condition': json['condition'],
		'gradeKey': json['gradeKey'] ?? undefined,
		'name': json['name'] ?? undefined,
		'label': json['label'] ?? undefined,
		'vaultUnits': json['vaultUnits'],
		'bestBidCents': json['bestBidCents'] ?? undefined,
		'bestAskCents': json['bestAskCents'] ?? undefined,
		'markCents': json['markCents'] ?? undefined,
		'markQuality': json['markQuality'],
	};
}
export function GetVaultMarketBullionKeyResponseBooksToJSON(value?: GetVaultMarketBullionKeyResponseBooks | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'variantId': value.variantId,
		'condition': value.condition,
		'gradeKey': value.gradeKey,
		'name': value.name,
		'label': value.label,
		'vaultUnits': value.vaultUnits,
		'bestBidCents': value.bestBidCents,
		'bestAskCents': value.bestAskCents,
		'markCents': value.markCents,
		'markQuality': value.markQuality,
	};
}
