import { UpdateLoyaltyProgramResponseData, UpdateLoyaltyProgramResponseDataFromJSON, UpdateLoyaltyProgramResponseDataToJSON } from './UpdateLoyaltyProgramResponseData.ts';
export interface UpdateLoyaltyProgramResponse {
	data: UpdateLoyaltyProgramResponseData;
}
export function UpdateLoyaltyProgramResponseFromJSON(json: any): UpdateLoyaltyProgramResponse {
	return UpdateLoyaltyProgramResponseFromJSONTyped(json, false);
}
export function UpdateLoyaltyProgramResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLoyaltyProgramResponse {
	if (json == null) return json;
	return {
		'data': UpdateLoyaltyProgramResponseDataFromJSON(json['data']),
	};
}
export function UpdateLoyaltyProgramResponseToJSON(value?: UpdateLoyaltyProgramResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateLoyaltyProgramResponseDataToJSON(value.data),
	};
}
