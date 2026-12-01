import { exists } from '../../runtime.ts';
import { GetRentalPolicyResponseData, GetRentalPolicyResponseDataFromJSON, GetRentalPolicyResponseDataToJSON } from './GetRentalPolicyResponseData.ts';
export interface GetRentalPolicyResponse {
	data?: GetRentalPolicyResponseData | null;
}
export function GetRentalPolicyResponseFromJSON(json: any): GetRentalPolicyResponse {
	return GetRentalPolicyResponseFromJSONTyped(json, false);
}
export function GetRentalPolicyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalPolicyResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetRentalPolicyResponseDataFromJSON(json['data']),
	};
}
export function GetRentalPolicyResponseToJSON(value?: GetRentalPolicyResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetRentalPolicyResponseDataToJSON(value.data),
	};
}
