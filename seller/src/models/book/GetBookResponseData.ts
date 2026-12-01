import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingTagRenameRequest,
  CreateListingTagRenameRequestFromJSON,
  CreateListingTagRenameRequestFromJSONTyped,
  CreateListingTagRenameRequestToJSON,
} from '../listing/CreateListingTagRenameRequest.ts';
import {
  GetBookExpenseResponseDataRange,
  GetBookExpenseResponseDataRangeFromJSON,
  GetBookExpenseResponseDataRangeFromJSONTyped,
  GetBookExpenseResponseDataRangeToJSON,
} from './GetBookExpenseResponseDataRange.ts';
import {
  GetBookResponseDataByMarketplace,
  GetBookResponseDataByMarketplaceFromJSON,
  GetBookResponseDataByMarketplaceFromJSONTyped,
  GetBookResponseDataByMarketplaceToJSON,
} from './GetBookResponseDataByMarketplace.ts';
import {
  GetBookResponseDataByStore,
  GetBookResponseDataByStoreFromJSON,
  GetBookResponseDataByStoreFromJSONTyped,
  GetBookResponseDataByStoreToJSON,
} from './GetBookResponseDataByStore.ts';
import {
  GetBookResponseDataCogsDetail,
  GetBookResponseDataCogsDetailFromJSON,
  GetBookResponseDataCogsDetailFromJSONTyped,
  GetBookResponseDataCogsDetailToJSON,
} from './GetBookResponseDataCogsDetail.ts';
import {
  GetBookResponseDataEstimatedTax,
  GetBookResponseDataEstimatedTaxFromJSON,
  GetBookResponseDataEstimatedTaxFromJSONTyped,
  GetBookResponseDataEstimatedTaxToJSON,
} from './GetBookResponseDataEstimatedTax.ts';
import {
  GetBookResponseDataExpensesTotals,
  GetBookResponseDataExpensesTotalsFromJSON,
  GetBookResponseDataExpensesTotalsFromJSONTyped,
  GetBookResponseDataExpensesTotalsToJSON,
} from './GetBookResponseDataExpensesTotals.ts';
import {
  GetBookResponseDataHealth,
  GetBookResponseDataHealthFromJSON,
  GetBookResponseDataHealthFromJSONTyped,
  GetBookResponseDataHealthToJSON,
} from './GetBookResponseDataHealth.ts';
import {
  GetBookResponseDataKpis,
  GetBookResponseDataKpisFromJSON,
  GetBookResponseDataKpisFromJSONTyped,
  GetBookResponseDataKpisToJSON,
} from './GetBookResponseDataKpis.ts';
import {
  GetBookResponseDataLiabilities,
  GetBookResponseDataLiabilitiesFromJSON,
  GetBookResponseDataLiabilitiesFromJSONTyped,
  GetBookResponseDataLiabilitiesToJSON,
} from './GetBookResponseDataLiabilities.ts';
import {
  GetBookResponseDataMileage,
  GetBookResponseDataMileageFromJSON,
  GetBookResponseDataMileageFromJSONTyped,
  GetBookResponseDataMileageToJSON,
} from './GetBookResponseDataMileage.ts';
import {
  GetBookResponseDataMonthly,
  GetBookResponseDataMonthlyFromJSON,
  GetBookResponseDataMonthlyFromJSONTyped,
  GetBookResponseDataMonthlyToJSON,
} from './GetBookResponseDataMonthly.ts';
import {
  GetBookResponseDataPnl,
  GetBookResponseDataPnlFromJSON,
  GetBookResponseDataPnlFromJSONTyped,
  GetBookResponseDataPnlToJSON,
} from './GetBookResponseDataPnl.ts';
import {
  GetBookResponseDataPrograms,
  GetBookResponseDataProgramsFromJSON,
  GetBookResponseDataProgramsFromJSONTyped,
  GetBookResponseDataProgramsToJSON,
} from './GetBookResponseDataPrograms.ts';
import {
  GetBookResponseDataSalesTax,
  GetBookResponseDataSalesTaxFromJSON,
  GetBookResponseDataSalesTaxFromJSONTyped,
  GetBookResponseDataSalesTaxToJSON,
} from './GetBookResponseDataSalesTax.ts';

export interface GetBookResponseData {
  year: number;
  /**
   * The year of the seller's earliest visible sale (archived included), so the year picker spans first sale to now;
   * null with no sales (readers then offer the current year and four back).
   */
  firstSaleYear?: number | null;
  period: GetBookResponseDataPeriodEnum;
  /**
   * The method every number below is on (the tax profile's; BOOKS_METHOD_NOTES has its one-line note).
   */
  method: GetBookResponseDataMethodEnum;
  range: GetBookExpenseResponseDataRange;
  prevRange: CreateListingTagRenameRequest;
  kpis: GetBookResponseDataKpis;
  pnl: GetBookResponseDataPnl;
  programs?: GetBookResponseDataPrograms | null;
  monthly: Array<GetBookResponseDataMonthly>;
  byMarketplace: Array<GetBookResponseDataByMarketplace>;
  /**
   * Per store (BooksStoreRow), default first; null with fewer than two stores. Absent from older payloads.
   */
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'year': json['year'],
    'firstSaleYear': !exists(json, 'firstSaleYear') ? undefined : json['firstSaleYear'],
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
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

