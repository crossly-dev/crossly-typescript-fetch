import { GetAnalyticExperimentResponseDataPage, GetAnalyticExperimentResponseDataPageFromJSON, GetAnalyticExperimentResponseDataPageToJSON } from './GetAnalyticExperimentResponseDataPage.ts';
import { GetAnalyticExperimentResponseDataRows, GetAnalyticExperimentResponseDataRowsFromJSON, GetAnalyticExperimentResponseDataRowsToJSON } from './GetAnalyticExperimentResponseDataRows.ts';
export interface GetAnalyticExperimentResponseData {
	rows: Array<GetAnalyticExperimentResponseDataRows>;
	page: GetAnalyticExperimentResponseDataPage;
}
export function GetAnalyticExperimentResponseDataFromJSON(json: any): GetAnalyticExperimentResponseData {
	return GetAnalyticExperimentResponseDataFromJSONTyped(json, false);
}
export function GetAnalyticExperimentResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticExperimentResponseData {
	if (json == null) return json;
	return {
		'rows': ((json['rows'] as Array<any>).map(GetAnalyticExperimentResponseDataRowsFromJSON)),
		'page': GetAnalyticExperimentResponseDataPageFromJSON(json['page']),
	};
}
export function GetAnalyticExperimentResponseDataToJSON(value?: GetAnalyticExperimentResponseData | null): any {
	if (value == null) return value;
	return {
		'rows': ((value.rows as Array<any>).map(GetAnalyticExperimentResponseDataRowsToJSON)),
		'page': GetAnalyticExperimentResponseDataPageToJSON(value.page),
	};
}
