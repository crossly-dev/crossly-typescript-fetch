import { exists } from '../../runtime.ts';
import { GetBillingUsageResponseData, GetBillingUsageResponseDataFromJSON, GetBillingUsageResponseDataToJSON } from './GetBillingUsageResponseData.ts';
export interface GetBillingUsageResponse {
	data?: GetBillingUsageResponseData;
}
export function GetBillingUsageResponseFromJSON(json: any): GetBillingUsageResponse {
	return GetBillingUsageResponseFromJSONTyped(json, false);
}
export function GetBillingUsageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBillingUsageResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetBillingUsageResponseDataFromJSON(json['data']),
	};
}
export function GetBillingUsageResponseToJSON(value?: GetBillingUsageResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBillingUsageResponseDataToJSON(value.data),
	};
}
