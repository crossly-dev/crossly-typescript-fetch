export interface ListWorldPlaceTradeTablesItemCash {
	cents: number;
	payer?: ListWorldPlaceTradeTablesItemCashPayerEnum;
}
export enum ListWorldPlaceTradeTablesItemCashPayerEnum {
	Seller = 'seller',
	Visitor = 'visitor'
}
export function ListWorldPlaceTradeTablesItemCashFromJSON(json: any): ListWorldPlaceTradeTablesItemCash {
	return ListWorldPlaceTradeTablesItemCashFromJSONTyped(json, false);
}
export function ListWorldPlaceTradeTablesItemCashFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceTradeTablesItemCash {
	if (json == null) return json;
	return {
		'cents': json['cents'],
		'payer': json['payer'] ?? undefined,
	};
}
export function ListWorldPlaceTradeTablesItemCashToJSON(value?: ListWorldPlaceTradeTablesItemCash | null): any {
	if (value == null) return value;
	return {
		'cents': value.cents,
		'payer': value.payer,
	};
}
