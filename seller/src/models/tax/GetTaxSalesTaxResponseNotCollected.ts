export interface GetTaxSalesTaxResponseNotCollected {
	country?: string | null;
	state?: string | null;
	jurisdiction?: string | null;
	reason?: GetTaxSalesTaxResponseNotCollectedReasonEnum;
	mayOwe: boolean;
	saleCount: number;
	grossCents: number;
	shippingCents: number;
	firstSaleAt: string;
	lastSaleAt: string;
}
export enum GetTaxSalesTaxResponseNotCollectedReasonEnum {
	Unavailable = 'unavailable',
	NotRegistered = 'not_registered',
	Exempt = 'exempt',
	NotTaxable = 'not_taxable',
	CrossBorder = 'cross_border'
}
export function GetTaxSalesTaxResponseNotCollectedFromJSON(json: any): GetTaxSalesTaxResponseNotCollected {
	return GetTaxSalesTaxResponseNotCollectedFromJSONTyped(json, false);
}
export function GetTaxSalesTaxResponseNotCollectedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxSalesTaxResponseNotCollected {
	if (json == null) return json;
	return {
		'country': json['country'] ?? undefined,
		'state': json['state'] ?? undefined,
		'jurisdiction': json['jurisdiction'] ?? undefined,
		'reason': json['reason'] ?? undefined,
		'mayOwe': json['mayOwe'],
		'saleCount': json['saleCount'],
		'grossCents': json['grossCents'],
		'shippingCents': json['shippingCents'],
		'firstSaleAt': json['firstSaleAt'],
		'lastSaleAt': json['lastSaleAt'],
	};
}
export function GetTaxSalesTaxResponseNotCollectedToJSON(value?: GetTaxSalesTaxResponseNotCollected | null): any {
	if (value == null) return value;
	return {
		'country': value.country,
		'state': value.state,
		'jurisdiction': value.jurisdiction,
		'reason': value.reason,
		'mayOwe': value.mayOwe,
		'saleCount': value.saleCount,
		'grossCents': value.grossCents,
		'shippingCents': value.shippingCents,
		'firstSaleAt': value.firstSaleAt,
		'lastSaleAt': value.lastSaleAt,
	};
}
