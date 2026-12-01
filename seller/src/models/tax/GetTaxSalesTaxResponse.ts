import { GetTaxSalesTaxResponseCrosslyCollectsIn, GetTaxSalesTaxResponseCrosslyCollectsInFromJSON, GetTaxSalesTaxResponseCrosslyCollectsInToJSON } from './GetTaxSalesTaxResponseCrosslyCollectsIn.ts';
import { GetTaxSalesTaxResponseNotCollected, GetTaxSalesTaxResponseNotCollectedFromJSON, GetTaxSalesTaxResponseNotCollectedToJSON } from './GetTaxSalesTaxResponseNotCollected.ts';
import { GetTaxSalesTaxResponseTotals, GetTaxSalesTaxResponseTotalsFromJSON, GetTaxSalesTaxResponseTotalsToJSON } from './GetTaxSalesTaxResponseTotals.ts';
export interface GetTaxSalesTaxResponse {
	from: string;
	to: string;
	notCollected: Array<GetTaxSalesTaxResponseNotCollected>;
	totals: GetTaxSalesTaxResponseTotals;
	crosslyCollectsIn: GetTaxSalesTaxResponseCrosslyCollectsIn;
	helpPath: string;
}
export function GetTaxSalesTaxResponseFromJSON(json: any): GetTaxSalesTaxResponse {
	return GetTaxSalesTaxResponseFromJSONTyped(json, false);
}
export function GetTaxSalesTaxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxSalesTaxResponse {
	if (json == null) return json;
	return {
		'from': json['from'],
		'to': json['to'],
		'notCollected': ((json['notCollected'] as Array<any>).map(GetTaxSalesTaxResponseNotCollectedFromJSON)),
		'totals': GetTaxSalesTaxResponseTotalsFromJSON(json['totals']),
		'crosslyCollectsIn': GetTaxSalesTaxResponseCrosslyCollectsInFromJSON(json['crosslyCollectsIn']),
		'helpPath': json['helpPath'],
	};
}
export function GetTaxSalesTaxResponseToJSON(value?: GetTaxSalesTaxResponse | null): any {
	if (value == null) return value;
	return {
		'from': value.from,
		'to': value.to,
		'notCollected': ((value.notCollected as Array<any>).map(GetTaxSalesTaxResponseNotCollectedToJSON)),
		'totals': GetTaxSalesTaxResponseTotalsToJSON(value.totals),
		'crosslyCollectsIn': GetTaxSalesTaxResponseCrosslyCollectsInToJSON(value.crosslyCollectsIn),
		'helpPath': value.helpPath,
	};
}
