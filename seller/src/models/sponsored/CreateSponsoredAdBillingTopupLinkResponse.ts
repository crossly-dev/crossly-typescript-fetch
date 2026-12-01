import { CreateSponsoredAdBillingTopupLinkResponseData, CreateSponsoredAdBillingTopupLinkResponseDataFromJSON, CreateSponsoredAdBillingTopupLinkResponseDataToJSON } from './CreateSponsoredAdBillingTopupLinkResponseData.ts';
export interface CreateSponsoredAdBillingTopupLinkResponse {
	data: CreateSponsoredAdBillingTopupLinkResponseData;
}
export function CreateSponsoredAdBillingTopupLinkResponseFromJSON(json: any): CreateSponsoredAdBillingTopupLinkResponse {
	return CreateSponsoredAdBillingTopupLinkResponseFromJSONTyped(json, false);
}
export function CreateSponsoredAdBillingTopupLinkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSponsoredAdBillingTopupLinkResponse {
	if (json == null) return json;
	return {
		'data': CreateSponsoredAdBillingTopupLinkResponseDataFromJSON(json['data']),
	};
}
export function CreateSponsoredAdBillingTopupLinkResponseToJSON(value?: CreateSponsoredAdBillingTopupLinkResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateSponsoredAdBillingTopupLinkResponseDataToJSON(value.data),
	};
}
