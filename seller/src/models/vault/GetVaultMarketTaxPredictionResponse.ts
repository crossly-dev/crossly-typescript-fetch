import { GetVaultMarketTaxPredictionResponseRows, GetVaultMarketTaxPredictionResponseRowsFromJSON, GetVaultMarketTaxPredictionResponseRowsToJSON } from './GetVaultMarketTaxPredictionResponseRows.ts';
import { GetVaultMarketTaxPredictionResponseTotals, GetVaultMarketTaxPredictionResponseTotalsFromJSON, GetVaultMarketTaxPredictionResponseTotalsToJSON } from './GetVaultMarketTaxPredictionResponseTotals.ts';
export interface GetVaultMarketTaxPredictionResponse {
	rows: Array<GetVaultMarketTaxPredictionResponseRows>;
	totals: GetVaultMarketTaxPredictionResponseTotals;
	note: string;
	year: number;
	product: string;
}
export function GetVaultMarketTaxPredictionResponseFromJSON(json: any): GetVaultMarketTaxPredictionResponse {
	return GetVaultMarketTaxPredictionResponseFromJSONTyped(json, false);
}
export function GetVaultMarketTaxPredictionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxPredictionResponse {
	if (json == null) return json;
	return {
		'rows': ((json['rows'] as Array<any>).map(GetVaultMarketTaxPredictionResponseRowsFromJSON)),
		'totals': GetVaultMarketTaxPredictionResponseTotalsFromJSON(json['totals']),
		'note': json['note'],
		'year': json['year'],
		'product': json['product'],
	};
}
export function GetVaultMarketTaxPredictionResponseToJSON(value?: GetVaultMarketTaxPredictionResponse | null): any {
	if (value == null) return value;
	return {
		'rows': ((value.rows as Array<any>).map(GetVaultMarketTaxPredictionResponseRowsToJSON)),
		'totals': GetVaultMarketTaxPredictionResponseTotalsToJSON(value.totals),
		'note': value.note,
		'year': value.year,
		'product': value.product,
	};
}
