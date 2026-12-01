import { GetWholesaleOverviewResponseData, GetWholesaleOverviewResponseDataFromJSON, GetWholesaleOverviewResponseDataToJSON } from './GetWholesaleOverviewResponseData.ts';
export interface GetWholesaleOverviewResponse {
	data: GetWholesaleOverviewResponseData;
}
export function GetWholesaleOverviewResponseFromJSON(json: any): GetWholesaleOverviewResponse {
	return GetWholesaleOverviewResponseFromJSONTyped(json, false);
}
export function GetWholesaleOverviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleOverviewResponse {
	if (json == null) return json;
	return {
		'data': GetWholesaleOverviewResponseDataFromJSON(json['data']),
	};
}
export function GetWholesaleOverviewResponseToJSON(value?: GetWholesaleOverviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWholesaleOverviewResponseDataToJSON(value.data),
	};
}
