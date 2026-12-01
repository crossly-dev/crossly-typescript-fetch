import { exists } from '../../runtime.ts';
import { GetBuyerListingGroupBuyResponseData, GetBuyerListingGroupBuyResponseDataFromJSON, GetBuyerListingGroupBuyResponseDataToJSON } from './GetBuyerListingGroupBuyResponseData.ts';
export interface GetBuyerListingGroupBuyResponse {
	data?: GetBuyerListingGroupBuyResponseData | null;
}
export function GetBuyerListingGroupBuyResponseFromJSON(json: any): GetBuyerListingGroupBuyResponse {
	return GetBuyerListingGroupBuyResponseFromJSONTyped(json, false);
}
export function GetBuyerListingGroupBuyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingGroupBuyResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetBuyerListingGroupBuyResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerListingGroupBuyResponseToJSON(value?: GetBuyerListingGroupBuyResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerListingGroupBuyResponseDataToJSON(value.data),
	};
}
