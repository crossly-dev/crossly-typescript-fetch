import { CreateBillingUpgradeResponseData, CreateBillingUpgradeResponseDataFromJSON, CreateBillingUpgradeResponseDataToJSON } from './CreateBillingUpgradeResponseData.ts';
export interface CreateBillingUpgradeResponse {
	data: CreateBillingUpgradeResponseData;
}
export function CreateBillingUpgradeResponseFromJSON(json: any): CreateBillingUpgradeResponse {
	return CreateBillingUpgradeResponseFromJSONTyped(json, false);
}
export function CreateBillingUpgradeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBillingUpgradeResponse {
	if (json == null) return json;
	return {
		'data': CreateBillingUpgradeResponseDataFromJSON(json['data']),
	};
}
export function CreateBillingUpgradeResponseToJSON(value?: CreateBillingUpgradeResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBillingUpgradeResponseDataToJSON(value.data),
	};
}
