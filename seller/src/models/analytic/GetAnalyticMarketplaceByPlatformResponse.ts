import { GetAnalyticMarketplaceByPlatformResponseData, GetAnalyticMarketplaceByPlatformResponseDataFromJSON, GetAnalyticMarketplaceByPlatformResponseDataToJSON } from './GetAnalyticMarketplaceByPlatformResponseData.ts';
export interface GetAnalyticMarketplaceByPlatformResponse {
	data: GetAnalyticMarketplaceByPlatformResponseData;
}
export function GetAnalyticMarketplaceByPlatformResponseFromJSON(json: any): GetAnalyticMarketplaceByPlatformResponse {
	return GetAnalyticMarketplaceByPlatformResponseFromJSONTyped(json, false);
}
export function GetAnalyticMarketplaceByPlatformResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceByPlatformResponse {
	if (json == null) return json;
	return {
		'data': GetAnalyticMarketplaceByPlatformResponseDataFromJSON(json['data']),
	};
}
export function GetAnalyticMarketplaceByPlatformResponseToJSON(value?: GetAnalyticMarketplaceByPlatformResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAnalyticMarketplaceByPlatformResponseDataToJSON(value.data),
	};
}
