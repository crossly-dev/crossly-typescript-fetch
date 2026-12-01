import { CreateSponsoredAdBoostRemoveResponseData, CreateSponsoredAdBoostRemoveResponseDataFromJSON, CreateSponsoredAdBoostRemoveResponseDataToJSON } from './CreateSponsoredAdBoostRemoveResponseData.ts';
export interface CreateSponsoredAdBoostRemoveResponse {
	data: CreateSponsoredAdBoostRemoveResponseData;
}
export function CreateSponsoredAdBoostRemoveResponseFromJSON(json: any): CreateSponsoredAdBoostRemoveResponse {
	return CreateSponsoredAdBoostRemoveResponseFromJSONTyped(json, false);
}
export function CreateSponsoredAdBoostRemoveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSponsoredAdBoostRemoveResponse {
	if (json == null) return json;
	return {
		'data': CreateSponsoredAdBoostRemoveResponseDataFromJSON(json['data']),
	};
}
export function CreateSponsoredAdBoostRemoveResponseToJSON(value?: CreateSponsoredAdBoostRemoveResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateSponsoredAdBoostRemoveResponseDataToJSON(value.data),
	};
}
