import { CreateCosmWithdrawalResponseData, CreateCosmWithdrawalResponseDataFromJSON, CreateCosmWithdrawalResponseDataToJSON } from './CreateCosmWithdrawalResponseData.ts';
export interface CreateCosmWithdrawalResponse {
	data: CreateCosmWithdrawalResponseData;
}
export function CreateCosmWithdrawalResponseFromJSON(json: any): CreateCosmWithdrawalResponse {
	return CreateCosmWithdrawalResponseFromJSONTyped(json, false);
}
export function CreateCosmWithdrawalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmWithdrawalResponse {
	if (json == null) return json;
	return {
		'data': CreateCosmWithdrawalResponseDataFromJSON(json['data']),
	};
}
export function CreateCosmWithdrawalResponseToJSON(value?: CreateCosmWithdrawalResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCosmWithdrawalResponseDataToJSON(value.data),
	};
}
