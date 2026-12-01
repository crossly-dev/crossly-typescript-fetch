export interface ListGradingRateCardItem {
	graderSlug: string;
	graderName: string;
	tierSlug: string;
	tierName: string;
	priceCents?: number | null;
	minCards: number;
	maxDeclaredCents?: number | null;
	source?: string | null;
}
export function ListGradingRateCardItemFromJSON(json: any): ListGradingRateCardItem {
	return ListGradingRateCardItemFromJSONTyped(json, false);
}
export function ListGradingRateCardItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGradingRateCardItem {
	if (json == null) return json;
	return {
		'graderSlug': json['graderSlug'],
		'graderName': json['graderName'],
		'tierSlug': json['tierSlug'],
		'tierName': json['tierName'],
		'priceCents': json['priceCents'] ?? undefined,
		'minCards': json['minCards'],
		'maxDeclaredCents': json['maxDeclaredCents'] ?? undefined,
		'source': json['source'] ?? undefined,
	};
}
export function ListGradingRateCardItemToJSON(value?: ListGradingRateCardItem | null): any {
	if (value == null) return value;
	return {
		'graderSlug': value.graderSlug,
		'graderName': value.graderName,
		'tierSlug': value.tierSlug,
		'tierName': value.tierName,
		'priceCents': value.priceCents,
		'minCards': value.minCards,
		'maxDeclaredCents': value.maxDeclaredCents,
		'source': value.source,
	};
}
