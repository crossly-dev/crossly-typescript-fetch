import { CreateWorldHallLoanResponseData, CreateWorldHallLoanResponseDataFromJSON, CreateWorldHallLoanResponseDataToJSON } from './CreateWorldHallLoanResponseData.ts';
export interface CreateWorldHallLoanResponse {
	data: CreateWorldHallLoanResponseData;
}
export function CreateWorldHallLoanResponseFromJSON(json: any): CreateWorldHallLoanResponse {
	return CreateWorldHallLoanResponseFromJSONTyped(json, false);
}
export function CreateWorldHallLoanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldHallLoanResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldHallLoanResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldHallLoanResponseToJSON(value?: CreateWorldHallLoanResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldHallLoanResponseDataToJSON(value.data),
	};
}
