import { GetBuyerGroupBuyShareLinkResponseData, GetBuyerGroupBuyShareLinkResponseDataFromJSON, GetBuyerGroupBuyShareLinkResponseDataToJSON } from './GetBuyerGroupBuyShareLinkResponseData.ts';
export interface GetBuyerGroupBuyShareLinkResponse {
	data: GetBuyerGroupBuyShareLinkResponseData;
}
export function GetBuyerGroupBuyShareLinkResponseFromJSON(json: any): GetBuyerGroupBuyShareLinkResponse {
	return GetBuyerGroupBuyShareLinkResponseFromJSONTyped(json, false);
}
export function GetBuyerGroupBuyShareLinkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerGroupBuyShareLinkResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerGroupBuyShareLinkResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerGroupBuyShareLinkResponseToJSON(value?: GetBuyerGroupBuyShareLinkResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerGroupBuyShareLinkResponseDataToJSON(value.data),
	};
}
