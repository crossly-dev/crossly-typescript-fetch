import { GetWorldManageOverviewResponseData, GetWorldManageOverviewResponseDataFromJSON, GetWorldManageOverviewResponseDataToJSON } from './GetWorldManageOverviewResponseData.ts';
export interface GetWorldManageOverviewResponse {
	data: GetWorldManageOverviewResponseData;
}
export function GetWorldManageOverviewResponseFromJSON(json: any): GetWorldManageOverviewResponse {
	return GetWorldManageOverviewResponseFromJSONTyped(json, false);
}
export function GetWorldManageOverviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageOverviewResponse {
	if (json == null) return json;
	return {
		'data': GetWorldManageOverviewResponseDataFromJSON(json['data']),
	};
}
export function GetWorldManageOverviewResponseToJSON(value?: GetWorldManageOverviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldManageOverviewResponseDataToJSON(value.data),
	};
}
