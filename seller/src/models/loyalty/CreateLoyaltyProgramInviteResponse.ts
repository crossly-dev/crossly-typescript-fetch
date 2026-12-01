import { CreateLoyaltyProgramInviteResponseData, CreateLoyaltyProgramInviteResponseDataFromJSON, CreateLoyaltyProgramInviteResponseDataToJSON } from './CreateLoyaltyProgramInviteResponseData.ts';
export interface CreateLoyaltyProgramInviteResponse {
	data: CreateLoyaltyProgramInviteResponseData;
}
export function CreateLoyaltyProgramInviteResponseFromJSON(json: any): CreateLoyaltyProgramInviteResponse {
	return CreateLoyaltyProgramInviteResponseFromJSONTyped(json, false);
}
export function CreateLoyaltyProgramInviteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyProgramInviteResponse {
	if (json == null) return json;
	return {
		'data': CreateLoyaltyProgramInviteResponseDataFromJSON(json['data']),
	};
}
export function CreateLoyaltyProgramInviteResponseToJSON(value?: CreateLoyaltyProgramInviteResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateLoyaltyProgramInviteResponseDataToJSON(value.data),
	};
}
