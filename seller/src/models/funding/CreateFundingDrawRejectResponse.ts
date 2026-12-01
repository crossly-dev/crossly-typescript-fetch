import { CreateFundingDrawRejectResponseData, CreateFundingDrawRejectResponseDataFromJSON, CreateFundingDrawRejectResponseDataToJSON } from './CreateFundingDrawRejectResponseData.ts';
export interface CreateFundingDrawRejectResponse {
	data: CreateFundingDrawRejectResponseData;
}
export function CreateFundingDrawRejectResponseFromJSON(json: any): CreateFundingDrawRejectResponse {
	return CreateFundingDrawRejectResponseFromJSONTyped(json, false);
}
export function CreateFundingDrawRejectResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingDrawRejectResponse {
	if (json == null) return json;
	return {
		'data': CreateFundingDrawRejectResponseDataFromJSON(json['data']),
	};
}
export function CreateFundingDrawRejectResponseToJSON(value?: CreateFundingDrawRejectResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateFundingDrawRejectResponseDataToJSON(value.data),
	};
}
