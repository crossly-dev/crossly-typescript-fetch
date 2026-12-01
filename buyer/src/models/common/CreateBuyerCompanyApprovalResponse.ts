import { CreateBuyerCompanyApprovalResponseData, CreateBuyerCompanyApprovalResponseDataFromJSON, CreateBuyerCompanyApprovalResponseDataToJSON } from './CreateBuyerCompanyApprovalResponseData.ts';
export interface CreateBuyerCompanyApprovalResponse {
	data: CreateBuyerCompanyApprovalResponseData;
}
export function CreateBuyerCompanyApprovalResponseFromJSON(json: any): CreateBuyerCompanyApprovalResponse {
	return CreateBuyerCompanyApprovalResponseFromJSONTyped(json, false);
}
export function CreateBuyerCompanyApprovalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCompanyApprovalResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerCompanyApprovalResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerCompanyApprovalResponseToJSON(value?: CreateBuyerCompanyApprovalResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerCompanyApprovalResponseDataToJSON(value.data),
	};
}
