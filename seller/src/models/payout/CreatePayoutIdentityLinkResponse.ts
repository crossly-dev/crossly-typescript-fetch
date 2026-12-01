import { CreatePayoutIdentityLinkResponseData, CreatePayoutIdentityLinkResponseDataFromJSON, CreatePayoutIdentityLinkResponseDataToJSON } from './CreatePayoutIdentityLinkResponseData.ts';
export interface CreatePayoutIdentityLinkResponse {
	data: CreatePayoutIdentityLinkResponseData;
}
export function CreatePayoutIdentityLinkResponseFromJSON(json: any): CreatePayoutIdentityLinkResponse {
	return CreatePayoutIdentityLinkResponseFromJSONTyped(json, false);
}
export function CreatePayoutIdentityLinkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePayoutIdentityLinkResponse {
	if (json == null) return json;
	return {
		'data': CreatePayoutIdentityLinkResponseDataFromJSON(json['data']),
	};
}
export function CreatePayoutIdentityLinkResponseToJSON(value?: CreatePayoutIdentityLinkResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreatePayoutIdentityLinkResponseDataToJSON(value.data),
	};
}
