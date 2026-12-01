import { GetGameEventSummaryResponseData, GetGameEventSummaryResponseDataFromJSON, GetGameEventSummaryResponseDataToJSON } from './GetGameEventSummaryResponseData.ts';
export interface GetGameEventSummaryResponse {
	data: GetGameEventSummaryResponseData;
}
export function GetGameEventSummaryResponseFromJSON(json: any): GetGameEventSummaryResponse {
	return GetGameEventSummaryResponseFromJSONTyped(json, false);
}
export function GetGameEventSummaryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameEventSummaryResponse {
	if (json == null) return json;
	return {
		'data': GetGameEventSummaryResponseDataFromJSON(json['data']),
	};
}
export function GetGameEventSummaryResponseToJSON(value?: GetGameEventSummaryResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetGameEventSummaryResponseDataToJSON(value.data),
	};
}
