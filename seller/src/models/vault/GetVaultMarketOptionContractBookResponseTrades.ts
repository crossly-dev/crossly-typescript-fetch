export interface GetVaultMarketOptionContractBookResponseTrades {
	id: string;
	priceCents: number;
	qtyMilli: number;
	takerSide?: string | null;
	venue: GetVaultMarketOptionContractBookResponseTradesVenueEnum;
	at: string;
}
export enum GetVaultMarketOptionContractBookResponseTradesVenueEnum {
	Self = 'self',
	Partner = 'partner'
}
export function GetVaultMarketOptionContractBookResponseTradesFromJSON(json: any): GetVaultMarketOptionContractBookResponseTrades {
	return GetVaultMarketOptionContractBookResponseTradesFromJSONTyped(json, false);
}
export function GetVaultMarketOptionContractBookResponseTradesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionContractBookResponseTrades {
	if (json == null) return json;
	return {
		'id': json['id'],
		'priceCents': json['priceCents'],
		'qtyMilli': json['qtyMilli'],
		'takerSide': json['takerSide'] ?? undefined,
		'venue': json['venue'],
		'at': json['at'],
	};
}
export function GetVaultMarketOptionContractBookResponseTradesToJSON(value?: GetVaultMarketOptionContractBookResponseTrades | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'priceCents': value.priceCents,
		'qtyMilli': value.qtyMilli,
		'takerSide': value.takerSide,
		'venue': value.venue,
		'at': value.at,
	};
}
