export interface ListVaultMarketMoversItem {
	bookKey: string;
	name?: string | null;
	label?: string | null;
	imageUrl?: string | null;
	units: number;
	markCents: number;
	markQuality: string;
	change24hBps?: number | null;
}
export function ListVaultMarketMoversItemFromJSON(json: any): ListVaultMarketMoversItem {
	return ListVaultMarketMoversItemFromJSONTyped(json, false);
}
export function ListVaultMarketMoversItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketMoversItem {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'name': json['name'] ?? undefined,
		'label': json['label'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'units': json['units'],
		'markCents': json['markCents'],
		'markQuality': json['markQuality'],
		'change24hBps': json['change24hBps'] ?? undefined,
	};
}
export function ListVaultMarketMoversItemToJSON(value?: ListVaultMarketMoversItem | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'name': value.name,
		'label': value.label,
		'imageUrl': value.imageUrl,
		'units': value.units,
		'markCents': value.markCents,
		'markQuality': value.markQuality,
		'change24hBps': value.change24hBps,
	};
}
