import { GetWorldStaffReputationResponseData, GetWorldStaffReputationResponseDataFromJSON, GetWorldStaffReputationResponseDataToJSON } from './GetWorldStaffReputationResponseData.ts';
export interface GetWorldStaffReputationResponse {
	data: GetWorldStaffReputationResponseData;
}
export function GetWorldStaffReputationResponseFromJSON(json: any): GetWorldStaffReputationResponse {
	return GetWorldStaffReputationResponseFromJSONTyped(json, false);
}
export function GetWorldStaffReputationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStaffReputationResponse {
	if (json == null) return json;
	return {
		'data': GetWorldStaffReputationResponseDataFromJSON(json['data']),
	};
}
export function GetWorldStaffReputationResponseToJSON(value?: GetWorldStaffReputationResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldStaffReputationResponseDataToJSON(value.data),
	};
}
