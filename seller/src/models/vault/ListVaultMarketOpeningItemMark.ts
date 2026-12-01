export interface ListVaultMarketOpeningItemMark {
	cents?: number | null;
	quality: ListVaultMarketOpeningItemMarkQualityEnum;
	asOf?: string | null;
}
export enum ListVaultMarketOpeningItemMarkQualityEnum {
	None = 'none',
	C = 'C',
	A = 'A',
	B = 'B'
}
export function ListVaultMarketOpeningItemMarkFromJSON(json: any): ListVaultMarketOpeningItemMark {
	return ListVaultMarketOpeningItemMarkFromJSONTyped(json, false);
}
export function ListVaultMarketOpeningItemMarkFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOpeningItemMark {
	if (json == null) return json;
	return {
		'cents': json['cents'] ?? undefined,
		'quality': json['quality'],
		'asOf': json['asOf'] ?? undefined,
	};
}
export function ListVaultMarketOpeningItemMarkToJSON(value?: ListVaultMarketOpeningItemMark | null): any {
	if (value == null) return value;
	return {
		'cents': value.cents,
		'quality': value.quality,
		'asOf': value.asOf,
	};
}
