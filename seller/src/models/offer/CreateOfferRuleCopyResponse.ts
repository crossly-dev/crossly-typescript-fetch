import { CreateOfferRuleCopyResponseData, CreateOfferRuleCopyResponseDataFromJSON, CreateOfferRuleCopyResponseDataToJSON } from './CreateOfferRuleCopyResponseData.ts';
export interface CreateOfferRuleCopyResponse {
	data: Array<CreateOfferRuleCopyResponseData>;
}
export function CreateOfferRuleCopyResponseFromJSON(json: any): CreateOfferRuleCopyResponse {
	return CreateOfferRuleCopyResponseFromJSONTyped(json, false);
}
export function CreateOfferRuleCopyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRuleCopyResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(CreateOfferRuleCopyResponseDataFromJSON)),
	};
}
export function CreateOfferRuleCopyResponseToJSON(value?: CreateOfferRuleCopyResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(CreateOfferRuleCopyResponseDataToJSON)),
	};
}
