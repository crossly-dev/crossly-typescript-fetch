import { exists } from '../../runtime.ts';
import { GetBuyerListingCertResponseData, GetBuyerListingCertResponseDataFromJSON, GetBuyerListingCertResponseDataToJSON } from './GetBuyerListingCertResponseData.ts';
export interface GetBuyerListingCertResponse {
	data?: GetBuyerListingCertResponseData | null;
}
export function GetBuyerListingCertResponseFromJSON(json: any): GetBuyerListingCertResponse {
	return GetBuyerListingCertResponseFromJSONTyped(json, false);
}
export function GetBuyerListingCertResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingCertResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetBuyerListingCertResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerListingCertResponseToJSON(value?: GetBuyerListingCertResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerListingCertResponseDataToJSON(value.data),
	};
}
