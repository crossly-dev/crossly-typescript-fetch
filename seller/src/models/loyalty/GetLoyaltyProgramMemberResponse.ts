import { GetLoyaltyProgramMemberResponseData, GetLoyaltyProgramMemberResponseDataFromJSON, GetLoyaltyProgramMemberResponseDataToJSON } from './GetLoyaltyProgramMemberResponseData.ts';
export interface GetLoyaltyProgramMemberResponse {
	data: GetLoyaltyProgramMemberResponseData;
}
export function GetLoyaltyProgramMemberResponseFromJSON(json: any): GetLoyaltyProgramMemberResponse {
	return GetLoyaltyProgramMemberResponseFromJSONTyped(json, false);
}
export function GetLoyaltyProgramMemberResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyProgramMemberResponse {
	if (json == null) return json;
	return {
		'data': GetLoyaltyProgramMemberResponseDataFromJSON(json['data']),
	};
}
export function GetLoyaltyProgramMemberResponseToJSON(value?: GetLoyaltyProgramMemberResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetLoyaltyProgramMemberResponseDataToJSON(value.data),
	};
}
