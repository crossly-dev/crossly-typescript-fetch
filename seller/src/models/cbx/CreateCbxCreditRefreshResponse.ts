import { CreateCbxCreditRefreshResponseData, CreateCbxCreditRefreshResponseDataFromJSON, CreateCbxCreditRefreshResponseDataToJSON } from './CreateCbxCreditRefreshResponseData.ts';
export interface CreateCbxCreditRefreshResponse {
	data: CreateCbxCreditRefreshResponseData;
}
export function CreateCbxCreditRefreshResponseFromJSON(json: any): CreateCbxCreditRefreshResponse {
	return CreateCbxCreditRefreshResponseFromJSONTyped(json, false);
}
export function CreateCbxCreditRefreshResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCreditRefreshResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxCreditRefreshResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxCreditRefreshResponseToJSON(value?: CreateCbxCreditRefreshResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxCreditRefreshResponseDataToJSON(value.data),
	};
}
