import { GetWorldWorkEarningResponseDataConnect, GetWorldWorkEarningResponseDataConnectFromJSON, GetWorldWorkEarningResponseDataConnectToJSON } from './GetWorldWorkEarningResponseDataConnect.ts';
import { GetWorldWorkEarningResponseDataLines, GetWorldWorkEarningResponseDataLinesFromJSON, GetWorldWorkEarningResponseDataLinesToJSON } from './GetWorldWorkEarningResponseDataLines.ts';
import { GetWorldWorkEarningResponseDataTotals, GetWorldWorkEarningResponseDataTotalsFromJSON, GetWorldWorkEarningResponseDataTotalsToJSON } from './GetWorldWorkEarningResponseDataTotals.ts';
export interface GetWorldWorkEarningResponseData {
	totals: GetWorldWorkEarningResponseDataTotals;
	lines: Array<GetWorldWorkEarningResponseDataLines>;
	connect: GetWorldWorkEarningResponseDataConnect;
}
export function GetWorldWorkEarningResponseDataFromJSON(json: any): GetWorldWorkEarningResponseData {
	return GetWorldWorkEarningResponseDataFromJSONTyped(json, false);
}
export function GetWorldWorkEarningResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWorkEarningResponseData {
	if (json == null) return json;
	return {
		'totals': GetWorldWorkEarningResponseDataTotalsFromJSON(json['totals']),
		'lines': ((json['lines'] as Array<any>).map(GetWorldWorkEarningResponseDataLinesFromJSON)),
		'connect': GetWorldWorkEarningResponseDataConnectFromJSON(json['connect']),
	};
}
export function GetWorldWorkEarningResponseDataToJSON(value?: GetWorldWorkEarningResponseData | null): any {
	if (value == null) return value;
	return {
		'totals': GetWorldWorkEarningResponseDataTotalsToJSON(value.totals),
		'lines': ((value.lines as Array<any>).map(GetWorldWorkEarningResponseDataLinesToJSON)),
		'connect': GetWorldWorkEarningResponseDataConnectToJSON(value.connect),
	};
}
