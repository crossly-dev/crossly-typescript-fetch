import { CreateFundingPayShippingLabelResponseData, CreateFundingPayShippingLabelResponseDataFromJSON, CreateFundingPayShippingLabelResponseDataToJSON } from './CreateFundingPayShippingLabelResponseData.ts';
export interface CreateFundingPayShippingLabelResponse {
	data: CreateFundingPayShippingLabelResponseData;
}
export function CreateFundingPayShippingLabelResponseFromJSON(json: any): CreateFundingPayShippingLabelResponse {
	return CreateFundingPayShippingLabelResponseFromJSONTyped(json, false);
}
export function CreateFundingPayShippingLabelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPayShippingLabelResponse {
	if (json == null) return json;
	return {
		'data': CreateFundingPayShippingLabelResponseDataFromJSON(json['data']),
	};
}
export function CreateFundingPayShippingLabelResponseToJSON(value?: CreateFundingPayShippingLabelResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateFundingPayShippingLabelResponseDataToJSON(value.data),
	};
}
