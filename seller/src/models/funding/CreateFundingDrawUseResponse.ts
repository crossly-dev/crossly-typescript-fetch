import { CreateFundingDrawUseResponseData, CreateFundingDrawUseResponseDataFromJSON, CreateFundingDrawUseResponseDataToJSON } from './CreateFundingDrawUseResponseData.ts';
export interface CreateFundingDrawUseResponse {
	data: CreateFundingDrawUseResponseData;
}
export function CreateFundingDrawUseResponseFromJSON(json: any): CreateFundingDrawUseResponse {
	return CreateFundingDrawUseResponseFromJSONTyped(json, false);
}
export function CreateFundingDrawUseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingDrawUseResponse {
	if (json == null) return json;
	return {
		'data': CreateFundingDrawUseResponseDataFromJSON(json['data']),
	};
}
export function CreateFundingDrawUseResponseToJSON(value?: CreateFundingDrawUseResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateFundingDrawUseResponseDataToJSON(value.data),
	};
}
