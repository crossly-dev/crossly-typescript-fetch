import { CreateWholesaleFreightRequestAnswerResponseData, CreateWholesaleFreightRequestAnswerResponseDataFromJSON, CreateWholesaleFreightRequestAnswerResponseDataToJSON } from './CreateWholesaleFreightRequestAnswerResponseData.ts';
export interface CreateWholesaleFreightRequestAnswerResponse {
	data: CreateWholesaleFreightRequestAnswerResponseData;
}
export function CreateWholesaleFreightRequestAnswerResponseFromJSON(json: any): CreateWholesaleFreightRequestAnswerResponse {
	return CreateWholesaleFreightRequestAnswerResponseFromJSONTyped(json, false);
}
export function CreateWholesaleFreightRequestAnswerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleFreightRequestAnswerResponse {
	if (json == null) return json;
	return {
		'data': CreateWholesaleFreightRequestAnswerResponseDataFromJSON(json['data']),
	};
}
export function CreateWholesaleFreightRequestAnswerResponseToJSON(value?: CreateWholesaleFreightRequestAnswerResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWholesaleFreightRequestAnswerResponseDataToJSON(value.data),
	};
}
