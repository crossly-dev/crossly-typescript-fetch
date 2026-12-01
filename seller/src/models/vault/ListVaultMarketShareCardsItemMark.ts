export interface ListVaultMarketShareCardsItemMark {
	cents?: number | null;
	quality: ListVaultMarketShareCardsItemMarkQualityEnum;
	asOf?: string | null;
}
export enum ListVaultMarketShareCardsItemMarkQualityEnum {
	None = 'none',
	C = 'C',
	A = 'A',
	B = 'B'
}
export function ListVaultMarketShareCardsItemMarkFromJSON(json: any): ListVaultMarketShareCardsItemMark {
	return ListVaultMarketShareCardsItemMarkFromJSONTyped(json, false);
}
export function ListVaultMarketShareCardsItemMarkFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareCardsItemMark {
	if (json == null) return json;
	return {
		'cents': json['cents'] ?? undefined,
		'quality': json['quality'],
		'asOf': json['asOf'] ?? undefined,
	};
}
export function ListVaultMarketShareCardsItemMarkToJSON(value?: ListVaultMarketShareCardsItemMark | null): any {
	if (value == null) return value;
	return {
		'cents': value.cents,
		'quality': value.quality,
		'asOf': value.asOf,
	};
}
