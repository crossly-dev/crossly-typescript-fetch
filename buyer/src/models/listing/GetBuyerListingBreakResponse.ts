import { exists } from '../../runtime.ts';
import { GetBuyerListingBreakResponseData, GetBuyerListingBreakResponseDataFromJSON, GetBuyerListingBreakResponseDataToJSON } from './GetBuyerListingBreakResponseData.ts';
export interface GetBuyerListingBreakResponse {
	data?: GetBuyerListingBreakResponseData | null;
}
export function GetBuyerListingBreakResponseFromJSON(json: any): GetBuyerListingBreakResponse {
	return GetBuyerListingBreakResponseFromJSONTyped(json, false);
}
export function GetBuyerListingBreakResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingBreakResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetBuyerListingBreakResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerListingBreakResponseToJSON(value?: GetBuyerListingBreakResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerListingBreakResponseDataToJSON(value.data),
	};
}
