import { GetVaultMarketTaxResponseSharesOpen, GetVaultMarketTaxResponseSharesOpenFromJSON, GetVaultMarketTaxResponseSharesOpenToJSON } from './GetVaultMarketTaxResponseSharesOpen.ts';
import { GetVaultMarketTaxResponseSharesSales, GetVaultMarketTaxResponseSharesSalesFromJSON, GetVaultMarketTaxResponseSharesSalesToJSON } from './GetVaultMarketTaxResponseSharesSales.ts';
import { GetVaultMarketTaxResponseSharesTotals, GetVaultMarketTaxResponseSharesTotalsFromJSON, GetVaultMarketTaxResponseSharesTotalsToJSON } from './GetVaultMarketTaxResponseSharesTotals.ts';
/** Round 13: Vault Shares lots and disposals (shares-tax.ts). */
export interface GetVaultMarketTaxResponseShares {
	totals: GetVaultMarketTaxResponseSharesTotals;
	sales: Array<GetVaultMarketTaxResponseSharesSales>;
	open: Array<GetVaultMarketTaxResponseSharesOpen>;
	note: string;
}
export function GetVaultMarketTaxResponseSharesFromJSON(json: any): GetVaultMarketTaxResponseShares {
	return GetVaultMarketTaxResponseSharesFromJSONTyped(json, false);
}
export function GetVaultMarketTaxResponseSharesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxResponseShares {
	if (json == null) return json;
	return {
		'totals': GetVaultMarketTaxResponseSharesTotalsFromJSON(json['totals']),
		'sales': ((json['sales'] as Array<any>).map(GetVaultMarketTaxResponseSharesSalesFromJSON)),
		'open': ((json['open'] as Array<any>).map(GetVaultMarketTaxResponseSharesOpenFromJSON)),
		'note': json['note'],
	};
}
export function GetVaultMarketTaxResponseSharesToJSON(value?: GetVaultMarketTaxResponseShares | null): any {
	if (value == null) return value;
	return {
		'totals': GetVaultMarketTaxResponseSharesTotalsToJSON(value.totals),
		'sales': ((value.sales as Array<any>).map(GetVaultMarketTaxResponseSharesSalesToJSON)),
		'open': ((value.open as Array<any>).map(GetVaultMarketTaxResponseSharesOpenToJSON)),
		'note': value.note,
	};
}
