export interface ListTaxSalesTaxNotCollectedItem {
	purchaseId: string;
	orderId?: string | null;
	platformOrderId?: string | null;
	soldAt: string;
	collectedBy: ListTaxSalesTaxNotCollectedItemCollectedByEnum;
	reason?: ListTaxSalesTaxNotCollectedItemReasonEnum;
	country?: string | null;
	state?: string | null;
	source: ListTaxSalesTaxNotCollectedItemSourceEnum;
	/** "NJ" / "GB" / null. */
	jurisdiction?: string | null;
	taxCents: number;
	/** What the buyer paid less the tax (item + shipping). */
	grossCents: number;
	shippingCents: number;
	mayOwe: boolean;
}
export enum ListTaxSalesTaxNotCollectedItemCollectedByEnum {
	Crossly = 'crossly',
	NotCollected = 'not_collected'
}/**
*/
export enum ListTaxSalesTaxNotCollectedItemReasonEnum {
	Unavailable = 'unavailable',
	NotRegistered = 'not_registered',
	Exempt = 'exempt',
	NotTaxable = 'not_taxable',
	CrossBorder = 'cross_border'
}/**
*/
export enum ListTaxSalesTaxNotCollectedItemSourceEnum {
	ShipTo = 'ship_to',
	Pickup = 'pickup'
}
export function ListTaxSalesTaxNotCollectedItemFromJSON(json: any): ListTaxSalesTaxNotCollectedItem {
	return ListTaxSalesTaxNotCollectedItemFromJSONTyped(json, false);
}
export function ListTaxSalesTaxNotCollectedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTaxSalesTaxNotCollectedItem {
	if (json == null) return json;
	return {
		'purchaseId': json['purchaseId'],
		'orderId': json['orderId'] ?? undefined,
		'platformOrderId': json['platformOrderId'] ?? undefined,
		'soldAt': json['soldAt'],
		'collectedBy': json['collectedBy'],
		'reason': json['reason'] ?? undefined,
		'country': json['country'] ?? undefined,
		'state': json['state'] ?? undefined,
		'source': json['source'],
		'jurisdiction': json['jurisdiction'] ?? undefined,
		'taxCents': json['taxCents'],
		'grossCents': json['grossCents'],
		'shippingCents': json['shippingCents'],
		'mayOwe': json['mayOwe'],
	};
}
export function ListTaxSalesTaxNotCollectedItemToJSON(value?: ListTaxSalesTaxNotCollectedItem | null): any {
	if (value == null) return value;
	return {
		'purchaseId': value.purchaseId,
		'orderId': value.orderId,
		'platformOrderId': value.platformOrderId,
		'soldAt': value.soldAt,
		'collectedBy': value.collectedBy,
		'reason': value.reason,
		'country': value.country,
		'state': value.state,
		'source': value.source,
		'jurisdiction': value.jurisdiction,
		'taxCents': value.taxCents,
		'grossCents': value.grossCents,
		'shippingCents': value.shippingCents,
		'mayOwe': value.mayOwe,
	};
}
