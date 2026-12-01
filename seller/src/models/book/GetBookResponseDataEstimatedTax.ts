import { GetBookResponseDataEstimatedTaxQuarters, GetBookResponseDataEstimatedTaxQuartersFromJSON, GetBookResponseDataEstimatedTaxQuartersToJSON } from './GetBookResponseDataEstimatedTaxQuarters.ts';
export interface GetBookResponseDataEstimatedTax {
	seTaxCents: number;
	incomeTaxCents?: number | null;
	setAsideCents: number;
	quarters: Array<GetBookResponseDataEstimatedTaxQuarters>;
	disclaimer: string;
}
export function GetBookResponseDataEstimatedTaxFromJSON(json: any): GetBookResponseDataEstimatedTax {
	return GetBookResponseDataEstimatedTaxFromJSONTyped(json, false);
}
export function GetBookResponseDataEstimatedTaxFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataEstimatedTax {
	if (json == null) return json;
	return {
		'seTaxCents': json['seTaxCents'],
		'incomeTaxCents': json['incomeTaxCents'] ?? undefined,
		'setAsideCents': json['setAsideCents'],
		'quarters': ((json['quarters'] as Array<any>).map(GetBookResponseDataEstimatedTaxQuartersFromJSON)),
		'disclaimer': json['disclaimer'],
	};
}
export function GetBookResponseDataEstimatedTaxToJSON(value?: GetBookResponseDataEstimatedTax | null): any {
	if (value == null) return value;
	return {
		'seTaxCents': value.seTaxCents,
		'incomeTaxCents': value.incomeTaxCents,
		'setAsideCents': value.setAsideCents,
		'quarters': ((value.quarters as Array<any>).map(GetBookResponseDataEstimatedTaxQuartersToJSON)),
		'disclaimer': value.disclaimer,
	};
}
