export interface GetOrderSalesTaxResponse {
	orderId: string;
	collectedBy: GetOrderSalesTaxResponseCollectedByEnum;
	reason?: GetOrderSalesTaxResponseReasonEnum;
	country?: string | null;
	state?: string | null;
	source: GetOrderSalesTaxResponseSourceEnum;
	jurisdiction?: string | null;
	taxCents: number;
	mayOwe: boolean;
	notice: string;
	/** Crossly collects in this jurisdiction TODAY (it may not have at the time of this sale). */
	crosslyCollectsThereNow: boolean;
	helpPath: string;
}
export enum GetOrderSalesTaxResponseCollectedByEnum {
	Crossly = 'crossly',
	NotCollected = 'not_collected'
}/**
*/
export enum GetOrderSalesTaxResponseReasonEnum {
	Unavailable = 'unavailable',
	NotRegistered = 'not_registered',
	Exempt = 'exempt',
	NotTaxable = 'not_taxable',
	CrossBorder = 'cross_border'
}/**
*/
export enum GetOrderSalesTaxResponseSourceEnum {
	ShipTo = 'ship_to',
	Pickup = 'pickup'
}
export function GetOrderSalesTaxResponseFromJSON(json: any): GetOrderSalesTaxResponse {
	return GetOrderSalesTaxResponseFromJSONTyped(json, false);
}
export function GetOrderSalesTaxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderSalesTaxResponse {
	if (json == null) return json;
	return {
		'orderId': json['orderId'],
		'collectedBy': json['collectedBy'],
		'reason': json['reason'] ?? undefined,
		'country': json['country'] ?? undefined,
		'state': json['state'] ?? undefined,
		'source': json['source'],
		'jurisdiction': json['jurisdiction'] ?? undefined,
		'taxCents': json['taxCents'],
		'mayOwe': json['mayOwe'],
		'notice': json['notice'],
		'crosslyCollectsThereNow': json['crosslyCollectsThereNow'],
		'helpPath': json['helpPath'],
	};
}
export function GetOrderSalesTaxResponseToJSON(value?: GetOrderSalesTaxResponse | null): any {
	if (value == null) return value;
	return {
		'orderId': value.orderId,
		'collectedBy': value.collectedBy,
		'reason': value.reason,
		'country': value.country,
		'state': value.state,
		'source': value.source,
		'jurisdiction': value.jurisdiction,
		'taxCents': value.taxCents,
		'mayOwe': value.mayOwe,
		'notice': value.notice,
		'crosslyCollectsThereNow': value.crosslyCollectsThereNow,
		'helpPath': value.helpPath,
	};
}
