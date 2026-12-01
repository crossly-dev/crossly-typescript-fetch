import { exists } from '../../runtime.ts';
import { GetBillingUsagePolicyResponseData, GetBillingUsagePolicyResponseDataFromJSON, GetBillingUsagePolicyResponseDataToJSON } from './GetBillingUsagePolicyResponseData.ts';
export interface GetBillingUsagePolicyResponse {
	data?: GetBillingUsagePolicyResponseData;
}
export function GetBillingUsagePolicyResponseFromJSON(json: any): GetBillingUsagePolicyResponse {
	return GetBillingUsagePolicyResponseFromJSONTyped(json, false);
}
export function GetBillingUsagePolicyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBillingUsagePolicyResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetBillingUsagePolicyResponseDataFromJSON(json['data']),
	};
}
export function GetBillingUsagePolicyResponseToJSON(value?: GetBillingUsagePolicyResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBillingUsagePolicyResponseDataToJSON(value.data),
	};
}
