import { exists } from '../../runtime.ts';
import { CreateListingTagRenameRequest, CreateListingTagRenameRequestFromJSON, CreateListingTagRenameRequestToJSON } from '../listing/CreateListingTagRenameRequest.ts';
import { GetBookExpenseResponseDataRange, GetBookExpenseResponseDataRangeFromJSON, GetBookExpenseResponseDataRangeToJSON } from './GetBookExpenseResponseDataRange.ts';
import { GetBookResponseDataByMarketplace, GetBookResponseDataByMarketplaceFromJSON, GetBookResponseDataByMarketplaceToJSON } from './GetBookResponseDataByMarketplace.ts';
import { GetBookResponseDataByStore, GetBookResponseDataByStoreFromJSON, GetBookResponseDataByStoreToJSON } from './GetBookResponseDataByStore.ts';
import { GetBookResponseDataCogsDetail, GetBookResponseDataCogsDetailFromJSON, GetBookResponseDataCogsDetailToJSON } from './GetBookResponseDataCogsDetail.ts';
import { GetBookResponseDataEstimatedTax, GetBookResponseDataEstimatedTaxFromJSON, GetBookResponseDataEstimatedTaxToJSON } from './GetBookResponseDataEstimatedTax.ts';
import { GetBookResponseDataExpensesTotals, GetBookResponseDataExpensesTotalsFromJSON, GetBookResponseDataExpensesTotalsToJSON } from './GetBookResponseDataExpensesTotals.ts';
import { GetBookResponseDataHealth, GetBookResponseDataHealthFromJSON, GetBookResponseDataHealthToJSON } from './GetBookResponseDataHealth.ts';
import { GetBookResponseDataKpis, GetBookResponseDataKpisFromJSON, GetBookResponseDataKpisToJSON } from './GetBookResponseDataKpis.ts';
import { GetBookResponseDataLiabilities, GetBookResponseDataLiabilitiesFromJSON, GetBookResponseDataLiabilitiesToJSON } from './GetBookResponseDataLiabilities.ts';
import { GetBookResponseDataMileage, GetBookResponseDataMileageFromJSON, GetBookResponseDataMileageToJSON } from './GetBookResponseDataMileage.ts';
import { GetBookResponseDataMonthly, GetBookResponseDataMonthlyFromJSON, GetBookResponseDataMonthlyToJSON } from './GetBookResponseDataMonthly.ts';
import { GetBookResponseDataPnl, GetBookResponseDataPnlFromJSON, GetBookResponseDataPnlToJSON } from './GetBookResponseDataPnl.ts';
import { GetBookResponseDataPrograms, GetBookResponseDataProgramsFromJSON, GetBookResponseDataProgramsToJSON } from './GetBookResponseDataPrograms.ts';
import { GetBookResponseDataSalesTax, GetBookResponseDataSalesTaxFromJSON, GetBookResponseDataSalesTaxToJSON } from './GetBookResponseDataSalesTax.ts';
export interface GetBookResponseData {
	year: number;
	/**
	 * The year of the seller's earliest visible sale (archived included), so the year picker spans first sale to now;
	 * null with no sales (readers then offer the current year and four back).
	 */
	firstSaleYear?: number | null;
	period: GetBookResponseDataPeriodEnum;
	/** The method every number below is on (the tax profile's; BOOKS_METHOD_NOTES has its one-line note). */
	method: GetBookResponseDataMethodEnum;
	range: GetBookExpenseResponseDataRange;
	prevRange: CreateListingTagRenameRequest;
	kpis: GetBookResponseDataKpis;
	pnl: GetBookResponseDataPnl;
	programs?: GetBookResponseDataPrograms | null;
	monthly: Array<GetBookResponseDataMonthly>;
	byMarketplace: Array<GetBookResponseDataByMarketplace>;
	/** Per store (BooksStoreRow), default first; null with fewer than two stores. Absent from older payloads. */
	byStore?: Array<GetBookResponseDataByStore> | null;
	cogsDetail: GetBookResponseDataCogsDetail;
	mileage: GetBookResponseDataMileage;
	expensesTotals: Array<GetBookResponseDataExpensesTotals>;
	estimatedTax: GetBookResponseDataEstimatedTax;
	salesTax: GetBookResponseDataSalesTax;
	liabilities?: GetBookResponseDataLiabilities | null;
	health: GetBookResponseDataHealth;
}
export enum GetBookResponseDataPeriodEnum {
	Fy = 'fy',
	Ytd = 'ytd',
	Q1 = 'q1',
	Q2 = 'q2',
	Q3 = 'q3',
	Q4 = 'q4',
	M01 = 'm01',
	M02 = 'm02',
	M03 = 'm03',
	M04 = 'm04',
	M05 = 'm05',
	M06 = 'm06',
	M07 = 'm07',
	M08 = 'm08',
	M09 = 'm09',
	M10 = 'm10',
	M11 = 'm11',
	M12 = 'm12'
}/**
*/
export enum GetBookResponseDataMethodEnum {
	Cash = 'cash',
	Accrual = 'accrual'
}
export function GetBookResponseDataFromJSON(json: any): GetBookResponseData {
	return GetBookResponseDataFromJSONTyped(json, false);
}
export function GetBookResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseData {
	if (json == null) return json;
	return {
		'year': json['year'],
		'firstSaleYear': json['firstSaleYear'] ?? undefined,
		'period': json['period'],
		'method': json['method'],
		'range': GetBookExpenseResponseDataRangeFromJSON(json['range']),
		'prevRange': CreateListingTagRenameRequestFromJSON(json['prevRange']),
		'kpis': GetBookResponseDataKpisFromJSON(json['kpis']),
		'pnl': GetBookResponseDataPnlFromJSON(json['pnl']),
		'programs': !exists(json, 'programs') ? undefined : GetBookResponseDataProgramsFromJSON(json['programs']),
		'monthly': ((json['monthly'] as Array<any>).map(GetBookResponseDataMonthlyFromJSON)),
		'byMarketplace': ((json['byMarketplace'] as Array<any>).map(GetBookResponseDataByMarketplaceFromJSON)),
		'byStore': !exists(json, 'byStore') ? undefined : (json['byStore'] === null ? null : (json['byStore'] as Array<any>).map(GetBookResponseDataByStoreFromJSON)),
		'cogsDetail': GetBookResponseDataCogsDetailFromJSON(json['cogsDetail']),
		'mileage': GetBookResponseDataMileageFromJSON(json['mileage']),
		'expensesTotals': ((json['expensesTotals'] as Array<any>).map(GetBookResponseDataExpensesTotalsFromJSON)),
		'estimatedTax': GetBookResponseDataEstimatedTaxFromJSON(json['estimatedTax']),
		'salesTax': GetBookResponseDataSalesTaxFromJSON(json['salesTax']),
		'liabilities': !exists(json, 'liabilities') ? undefined : GetBookResponseDataLiabilitiesFromJSON(json['liabilities']),
		'health': GetBookResponseDataHealthFromJSON(json['health']),
	};
}
export function GetBookResponseDataToJSON(value?: GetBookResponseData | null): any {
	if (value == null) return value;
	return {
		'year': value.year,
		'firstSaleYear': value.firstSaleYear,
		'period': value.period,
		'method': value.method,
		'range': GetBookExpenseResponseDataRangeToJSON(value.range),
		'prevRange': CreateListingTagRenameRequestToJSON(value.prevRange),
		'kpis': GetBookResponseDataKpisToJSON(value.kpis),
		'pnl': GetBookResponseDataPnlToJSON(value.pnl),
		'programs': GetBookResponseDataProgramsToJSON(value.programs),
		'monthly': ((value.monthly as Array<any>).map(GetBookResponseDataMonthlyToJSON)),
		'byMarketplace': ((value.byMarketplace as Array<any>).map(GetBookResponseDataByMarketplaceToJSON)),
		'byStore': value.byStore === undefined ? undefined : (value.byStore === null ? null : (value.byStore as Array<any>).map(GetBookResponseDataByStoreToJSON)),
		'cogsDetail': GetBookResponseDataCogsDetailToJSON(value.cogsDetail),
		'mileage': GetBookResponseDataMileageToJSON(value.mileage),
		'expensesTotals': ((value.expensesTotals as Array<any>).map(GetBookResponseDataExpensesTotalsToJSON)),
		'estimatedTax': GetBookResponseDataEstimatedTaxToJSON(value.estimatedTax),
		'salesTax': GetBookResponseDataSalesTaxToJSON(value.salesTax),
		'liabilities': GetBookResponseDataLiabilitiesToJSON(value.liabilities),
		'health': GetBookResponseDataHealthToJSON(value.health),
	};
}
