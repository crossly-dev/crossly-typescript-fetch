import { GetDetectedEventOverviewResponseData, GetDetectedEventOverviewResponseDataFromJSON, GetDetectedEventOverviewResponseDataToJSON } from './GetDetectedEventOverviewResponseData.ts';
export interface GetDetectedEventOverviewResponse {
	data: GetDetectedEventOverviewResponseData;
}
export function GetDetectedEventOverviewResponseFromJSON(json: any): GetDetectedEventOverviewResponse {
	return GetDetectedEventOverviewResponseFromJSONTyped(json, false);
}
export function GetDetectedEventOverviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDetectedEventOverviewResponse {
	if (json == null) return json;
	return {
		'data': GetDetectedEventOverviewResponseDataFromJSON(json['data']),
	};
}
export function GetDetectedEventOverviewResponseToJSON(value?: GetDetectedEventOverviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetDetectedEventOverviewResponseDataToJSON(value.data),
	};
}
