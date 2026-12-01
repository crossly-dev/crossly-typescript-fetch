import { GetAutomationActivityResponseDataCaps, GetAutomationActivityResponseDataCapsFromJSON, GetAutomationActivityResponseDataCapsToJSON } from './GetAutomationActivityResponseDataCaps.ts';
import { GetAutomationActivityResponseDataNext, GetAutomationActivityResponseDataNextFromJSON, GetAutomationActivityResponseDataNextToJSON } from './GetAutomationActivityResponseDataNext.ts';
import { GetAutomationActivityResponseDataSummary, GetAutomationActivityResponseDataSummaryFromJSON, GetAutomationActivityResponseDataSummaryToJSON } from './GetAutomationActivityResponseDataSummary.ts';
export interface GetAutomationActivityResponseData {
	summary: GetAutomationActivityResponseDataSummary;
	next: GetAutomationActivityResponseDataNext;
	caps: GetAutomationActivityResponseDataCaps;
}
export function GetAutomationActivityResponseDataFromJSON(json: any): GetAutomationActivityResponseData {
	return GetAutomationActivityResponseDataFromJSONTyped(json, false);
}
export function GetAutomationActivityResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationActivityResponseData {
	if (json == null) return json;
	return {
		'summary': GetAutomationActivityResponseDataSummaryFromJSON(json['summary']),
		'next': GetAutomationActivityResponseDataNextFromJSON(json['next']),
		'caps': GetAutomationActivityResponseDataCapsFromJSON(json['caps']),
	};
}
export function GetAutomationActivityResponseDataToJSON(value?: GetAutomationActivityResponseData | null): any {
	if (value == null) return value;
	return {
		'summary': GetAutomationActivityResponseDataSummaryToJSON(value.summary),
		'next': GetAutomationActivityResponseDataNextToJSON(value.next),
		'caps': GetAutomationActivityResponseDataCapsToJSON(value.caps),
	};
}
