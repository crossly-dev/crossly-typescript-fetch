import { CreateLoyaltyProgramMemberPointResponseData, CreateLoyaltyProgramMemberPointResponseDataFromJSON, CreateLoyaltyProgramMemberPointResponseDataToJSON } from './CreateLoyaltyProgramMemberPointResponseData.ts';
export interface CreateLoyaltyProgramMemberPointResponse {
	data: CreateLoyaltyProgramMemberPointResponseData;
}
export function CreateLoyaltyProgramMemberPointResponseFromJSON(json: any): CreateLoyaltyProgramMemberPointResponse {
	return CreateLoyaltyProgramMemberPointResponseFromJSONTyped(json, false);
}
export function CreateLoyaltyProgramMemberPointResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyProgramMemberPointResponse {
	if (json == null) return json;
	return {
		'data': CreateLoyaltyProgramMemberPointResponseDataFromJSON(json['data']),
	};
}
export function CreateLoyaltyProgramMemberPointResponseToJSON(value?: CreateLoyaltyProgramMemberPointResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateLoyaltyProgramMemberPointResponseDataToJSON(value.data),
	};
}
