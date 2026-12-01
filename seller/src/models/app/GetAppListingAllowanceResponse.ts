import { GetAppListingAllowanceResponseData, GetAppListingAllowanceResponseDataFromJSON, GetAppListingAllowanceResponseDataToJSON } from './GetAppListingAllowanceResponseData.ts';
export interface GetAppListingAllowanceResponse {
	data: GetAppListingAllowanceResponseData;
}
export function GetAppListingAllowanceResponseFromJSON(json: any): GetAppListingAllowanceResponse {
	return GetAppListingAllowanceResponseFromJSONTyped(json, false);
}
export function GetAppListingAllowanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAppListingAllowanceResponse {
	if (json == null) return json;
	return {
		'data': GetAppListingAllowanceResponseDataFromJSON(json['data']),
	};
}
export function GetAppListingAllowanceResponseToJSON(value?: GetAppListingAllowanceResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAppListingAllowanceResponseDataToJSON(value.data),
	};
}
