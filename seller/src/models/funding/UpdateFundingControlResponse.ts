import { GetFundingControlResponseDataPolicy, GetFundingControlResponseDataPolicyFromJSON, GetFundingControlResponseDataPolicyToJSON } from './GetFundingControlResponseDataPolicy.ts';
export interface UpdateFundingControlResponse {
	data: GetFundingControlResponseDataPolicy;
}
export function UpdateFundingControlResponseFromJSON(json: any): UpdateFundingControlResponse {
	return UpdateFundingControlResponseFromJSONTyped(json, false);
}
export function UpdateFundingControlResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateFundingControlResponse {
	if (json == null) return json;
	return {
		'data': GetFundingControlResponseDataPolicyFromJSON(json['data']),
	};
}
export function UpdateFundingControlResponseToJSON(value?: UpdateFundingControlResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetFundingControlResponseDataPolicyToJSON(value.data),
	};
}
