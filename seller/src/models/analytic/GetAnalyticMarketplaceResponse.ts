import { GetAnalyticMarketplaceResponseData, GetAnalyticMarketplaceResponseDataFromJSON, GetAnalyticMarketplaceResponseDataToJSON } from './GetAnalyticMarketplaceResponseData.ts';
export interface GetAnalyticMarketplaceResponse {
	data: GetAnalyticMarketplaceResponseData;
}
export function GetAnalyticMarketplaceResponseFromJSON(json: any): GetAnalyticMarketplaceResponse {
	return GetAnalyticMarketplaceResponseFromJSONTyped(json, false);
}
export function GetAnalyticMarketplaceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceResponse {
	if (json == null) return json;
	return {
		'data': GetAnalyticMarketplaceResponseDataFromJSON(json['data']),
	};
}
export function GetAnalyticMarketplaceResponseToJSON(value?: GetAnalyticMarketplaceResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAnalyticMarketplaceResponseDataToJSON(value.data),
	};
}
