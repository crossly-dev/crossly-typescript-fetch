import { GetTaxScheduleCResponseCents, GetTaxScheduleCResponseCentsFromJSON, GetTaxScheduleCResponseCentsToJSON } from './GetTaxScheduleCResponseCents.ts';
import { GetTaxScheduleCResponseCounts, GetTaxScheduleCResponseCountsFromJSON, GetTaxScheduleCResponseCountsToJSON } from './GetTaxScheduleCResponseCounts.ts';
import { GetTaxScheduleCResponseExpenses, GetTaxScheduleCResponseExpensesFromJSON, GetTaxScheduleCResponseExpensesToJSON } from './GetTaxScheduleCResponseExpenses.ts';
import { GetTaxScheduleCResponsePartII, GetTaxScheduleCResponsePartIIFromJSON, GetTaxScheduleCResponsePartIIToJSON } from './GetTaxScheduleCResponsePartII.ts';
import { GetTaxScheduleCResponsePartIII, GetTaxScheduleCResponsePartIIIFromJSON, GetTaxScheduleCResponsePartIIIToJSON } from './GetTaxScheduleCResponsePartIII.ts';
export interface GetTaxScheduleCResponse {
	year: number;
	businessName?: string | null;
	ein?: string | null;
	address?: string | null;
	/** Line F, the accounting method the books (and so every line) are kept on. */
	accountingMethod: GetTaxScheduleCResponseAccountingMethodEnum;
	/** Line 1: sales, rental income and tips. */
	grossReceipts: number;
	returnsAndAllowances: number;
	netSales: number;
	/** Line 6: rental deposits kept (damage claims recovered, deposits forfeited). */
	otherIncome: number;
	expenses: GetTaxScheduleCResponseExpenses;
	/** Line 28. Part II only: cost of goods is line 4, not an expense. */
	totalExpenses: number;
	/** Line 31. */
	netProfit: number;
	/** Part II, only lines with an amount, in form order. */
	partII: Array<GetTaxScheduleCResponsePartII>;
	partIII: GetTaxScheduleCResponsePartIII;
	cents: GetTaxScheduleCResponseCents;
	counts: GetTaxScheduleCResponseCounts;
}
export enum GetTaxScheduleCResponseAccountingMethodEnum {
	Cash = 'cash',
	Accrual = 'accrual'
}
export function GetTaxScheduleCResponseFromJSON(json: any): GetTaxScheduleCResponse {
	return GetTaxScheduleCResponseFromJSONTyped(json, false);
}
export function GetTaxScheduleCResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxScheduleCResponse {
	if (json == null) return json;
	return {
		'year': json['year'],
		'businessName': json['businessName'] ?? undefined,
		'ein': json['ein'] ?? undefined,
		'address': json['address'] ?? undefined,
		'accountingMethod': json['accountingMethod'],
		'grossReceipts': json['grossReceipts'],
		'returnsAndAllowances': json['returnsAndAllowances'],
		'netSales': json['netSales'],
		'otherIncome': json['otherIncome'],
		'expenses': GetTaxScheduleCResponseExpensesFromJSON(json['expenses']),
		'totalExpenses': json['totalExpenses'],
		'netProfit': json['netProfit'],
		'partII': ((json['partII'] as Array<any>).map(GetTaxScheduleCResponsePartIIFromJSON)),
		'partIII': GetTaxScheduleCResponsePartIIIFromJSON(json['partIII']),
		'cents': GetTaxScheduleCResponseCentsFromJSON(json['cents']),
		'counts': GetTaxScheduleCResponseCountsFromJSON(json['counts']),
	};
}
export function GetTaxScheduleCResponseToJSON(value?: GetTaxScheduleCResponse | null): any {
	if (value == null) return value;
	return {
		'year': value.year,
		'businessName': value.businessName,
		'ein': value.ein,
		'address': value.address,
		'accountingMethod': value.accountingMethod,
		'grossReceipts': value.grossReceipts,
		'returnsAndAllowances': value.returnsAndAllowances,
		'netSales': value.netSales,
		'otherIncome': value.otherIncome,
		'expenses': GetTaxScheduleCResponseExpensesToJSON(value.expenses),
		'totalExpenses': value.totalExpenses,
		'netProfit': value.netProfit,
		'partII': ((value.partII as Array<any>).map(GetTaxScheduleCResponsePartIIToJSON)),
		'partIII': GetTaxScheduleCResponsePartIIIToJSON(value.partIII),
		'cents': GetTaxScheduleCResponseCentsToJSON(value.cents),
		'counts': GetTaxScheduleCResponseCountsToJSON(value.counts),
	};
}
