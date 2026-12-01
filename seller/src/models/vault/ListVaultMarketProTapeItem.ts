export interface ListVaultMarketProTapeItem {
	id: string;
	priceCents: number;
	makerSide?: string | null;
	takerSide?: string | null;
	at: string;
}
export function ListVaultMarketProTapeItemFromJSON(json: any): ListVaultMarketProTapeItem {
	return ListVaultMarketProTapeItemFromJSONTyped(json, false);
}
export function ListVaultMarketProTapeItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketProTapeItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'priceCents': json['priceCents'],
		'makerSide': json['makerSide'] ?? undefined,
		'takerSide': json['takerSide'] ?? undefined,
		'at': json['at'],
	};
}
export function ListVaultMarketProTapeItemToJSON(value?: ListVaultMarketProTapeItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'priceCents': value.priceCents,
		'makerSide': value.makerSide,
		'takerSide': value.takerSide,
		'at': value.at,
	};
}
