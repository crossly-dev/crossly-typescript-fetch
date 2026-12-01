import { GetVaultMarketTaxResponseSharesOpen, GetVaultMarketTaxResponseSharesOpenFromJSON, GetVaultMarketTaxResponseSharesOpenToJSON } from './GetVaultMarketTaxResponseSharesOpen.ts';
import { GetVaultMarketTaxResponseSharesSales, GetVaultMarketTaxResponseSharesSalesFromJSON, GetVaultMarketTaxResponseSharesSalesToJSON } from './GetVaultMarketTaxResponseSharesSales.ts';
import { GetVaultMarketTaxResponseSharesTotals, GetVaultMarketTaxResponseSharesTotalsFromJSON, GetVaultMarketTaxResponseSharesTotalsToJSON } from './GetVaultMarketTaxResponseSharesTotals.ts';
export interface GetVaultMarketTaxShareResponse {
	totals: GetVaultMarketTaxResponseSharesTotals;
	sales: Array<GetVaultMarketTaxResponseSharesSales>;
	open: Array<GetVaultMarketTaxResponseSharesOpen>;
	note: string;
	year: number;
	product: string;
}
export function GetVaultMarketTaxShareResponseFromJSON(json: any): GetVaultMarketTaxShareResponse {
	return GetVaultMarketTaxShareResponseFromJSONTyped(json, false);
}
export function GetVaultMarketTaxShareResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxShareResponse {
	if (json == null) return json;
	return {
		'totals': GetVaultMarketTaxResponseSharesTotalsFromJSON(json['totals']),
		'sales': ((json['sales'] as Array<any>).map(GetVaultMarketTaxResponseSharesSalesFromJSON)),
		'open': ((json['open'] as Array<any>).map(GetVaultMarketTaxResponseSharesOpenFromJSON)),
		'note': json['note'],
		'year': json['year'],
		'product': json['product'],
	};
}
export function GetVaultMarketTaxShareResponseToJSON(value?: GetVaultMarketTaxShareResponse | null): any {
	if (value == null) return value;
	return {
		'totals': GetVaultMarketTaxResponseSharesTotalsToJSON(value.totals),
		'sales': ((value.sales as Array<any>).map(GetVaultMarketTaxResponseSharesSalesToJSON)),
		'open': ((value.open as Array<any>).map(GetVaultMarketTaxResponseSharesOpenToJSON)),
		'note': value.note,
		'year': value.year,
		'product': value.product,
	};
}
