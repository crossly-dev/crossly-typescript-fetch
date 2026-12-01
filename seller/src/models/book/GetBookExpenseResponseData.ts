import { GetAnalyticExperimentResponseDataPage, GetAnalyticExperimentResponseDataPageFromJSON, GetAnalyticExperimentResponseDataPageToJSON } from '../analytic/GetAnalyticExperimentResponseDataPage.ts';
import { GetBookExpenseResponseDataRange, GetBookExpenseResponseDataRangeFromJSON, GetBookExpenseResponseDataRangeToJSON } from './GetBookExpenseResponseDataRange.ts';
import { GetBookExpenseResponseDataRows, GetBookExpenseResponseDataRowsFromJSON, GetBookExpenseResponseDataRowsToJSON } from './GetBookExpenseResponseDataRows.ts';
export interface GetBookExpenseResponseData {
	page: GetAnalyticExperimentResponseDataPage;
	range: GetBookExpenseResponseDataRange;
	totalCents: number;
	rows: Array<GetBookExpenseResponseDataRows>;
}
export function GetBookExpenseResponseDataFromJSON(json: any): GetBookExpenseResponseData {
	return GetBookExpenseResponseDataFromJSONTyped(json, false);
}
export function GetBookExpenseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookExpenseResponseData {
	if (json == null) return json;
	return {
		'page': GetAnalyticExperimentResponseDataPageFromJSON(json['page']),
		'range': GetBookExpenseResponseDataRangeFromJSON(json['range']),
		'totalCents': json['totalCents'],
		'rows': ((json['rows'] as Array<any>).map(GetBookExpenseResponseDataRowsFromJSON)),
	};
}
export function GetBookExpenseResponseDataToJSON(value?: GetBookExpenseResponseData | null): any {
	if (value == null) return value;
	return {
		'page': GetAnalyticExperimentResponseDataPageToJSON(value.page),
		'range': GetBookExpenseResponseDataRangeToJSON(value.range),
		'totalCents': value.totalCents,
		'rows': ((value.rows as Array<any>).map(GetBookExpenseResponseDataRowsToJSON)),
	};
}
