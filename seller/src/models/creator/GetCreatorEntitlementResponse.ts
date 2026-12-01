import { exists } from '../../runtime.ts';
import { GetCreatorEntitlementResponseData, GetCreatorEntitlementResponseDataFromJSON, GetCreatorEntitlementResponseDataToJSON } from './GetCreatorEntitlementResponseData.ts';
export interface GetCreatorEntitlementResponse {
	data?: GetCreatorEntitlementResponseData;
}
export function GetCreatorEntitlementResponseFromJSON(json: any): GetCreatorEntitlementResponse {
	return GetCreatorEntitlementResponseFromJSONTyped(json, false);
}
export function GetCreatorEntitlementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorEntitlementResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetCreatorEntitlementResponseDataFromJSON(json['data']),
	};
}
export function GetCreatorEntitlementResponseToJSON(value?: GetCreatorEntitlementResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCreatorEntitlementResponseDataToJSON(value.data),
	};
}
