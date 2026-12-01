import { CreateFundingDrawResponseData, CreateFundingDrawResponseDataFromJSON, CreateFundingDrawResponseDataToJSON } from './CreateFundingDrawResponseData.ts';
export interface CreateFundingDrawResponse {
	data: CreateFundingDrawResponseData;
}
export function CreateFundingDrawResponseFromJSON(json: any): CreateFundingDrawResponse {
	return CreateFundingDrawResponseFromJSONTyped(json, false);
}
export function CreateFundingDrawResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingDrawResponse {
	if (json == null) return json;
	return {
		'data': CreateFundingDrawResponseDataFromJSON(json['data']),
	};
}
export function CreateFundingDrawResponseToJSON(value?: CreateFundingDrawResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateFundingDrawResponseDataToJSON(value.data),
	};
}
