import { CreateBuyerProtectionPlanCancelResponseData, CreateBuyerProtectionPlanCancelResponseDataFromJSON, CreateBuyerProtectionPlanCancelResponseDataToJSON } from './CreateBuyerProtectionPlanCancelResponseData.ts';
export interface CreateBuyerProtectionPlanCancelResponse {
	data: CreateBuyerProtectionPlanCancelResponseData;
}
export function CreateBuyerProtectionPlanCancelResponseFromJSON(json: any): CreateBuyerProtectionPlanCancelResponse {
	return CreateBuyerProtectionPlanCancelResponseFromJSONTyped(json, false);
}
export function CreateBuyerProtectionPlanCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerProtectionPlanCancelResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerProtectionPlanCancelResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerProtectionPlanCancelResponseToJSON(value?: CreateBuyerProtectionPlanCancelResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerProtectionPlanCancelResponseDataToJSON(value.data),
	};
}
