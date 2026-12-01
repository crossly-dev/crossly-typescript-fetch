export interface ListWorldPlaceTradeTablesItemTotals {
	seller: number;
	visitor: number;
	feeCents: number;
}
export function ListWorldPlaceTradeTablesItemTotalsFromJSON(json: any): ListWorldPlaceTradeTablesItemTotals {
	return ListWorldPlaceTradeTablesItemTotalsFromJSONTyped(json, false);
}
export function ListWorldPlaceTradeTablesItemTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceTradeTablesItemTotals {
	if (json == null) return json;
	return {
		'seller': json['seller'],
		'visitor': json['visitor'],
		'feeCents': json['feeCents'],
	};
}
export function ListWorldPlaceTradeTablesItemTotalsToJSON(value?: ListWorldPlaceTradeTablesItemTotals | null): any {
	if (value == null) return value;
	return {
		'seller': value.seller,
		'visitor': value.visitor,
		'feeCents': value.feeCents,
	};
}
