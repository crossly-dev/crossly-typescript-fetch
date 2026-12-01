import { CreateFundingWaitlistResponseData, CreateFundingWaitlistResponseDataFromJSON, CreateFundingWaitlistResponseDataToJSON } from './CreateFundingWaitlistResponseData.ts';
export interface CreateFundingWaitlistResponse {
	data: CreateFundingWaitlistResponseData;
}
export function CreateFundingWaitlistResponseFromJSON(json: any): CreateFundingWaitlistResponse {
	return CreateFundingWaitlistResponseFromJSONTyped(json, false);
}
export function CreateFundingWaitlistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingWaitlistResponse {
	if (json == null) return json;
	return {
		'data': CreateFundingWaitlistResponseDataFromJSON(json['data']),
	};
}
export function CreateFundingWaitlistResponseToJSON(value?: CreateFundingWaitlistResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateFundingWaitlistResponseDataToJSON(value.data),
	};
}
