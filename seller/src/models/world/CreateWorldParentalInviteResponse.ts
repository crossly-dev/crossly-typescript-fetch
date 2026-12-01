import { CreateWorldParentalInviteResponseData, CreateWorldParentalInviteResponseDataFromJSON, CreateWorldParentalInviteResponseDataToJSON } from './CreateWorldParentalInviteResponseData.ts';
export interface CreateWorldParentalInviteResponse {
	data: CreateWorldParentalInviteResponseData;
}
export function CreateWorldParentalInviteResponseFromJSON(json: any): CreateWorldParentalInviteResponse {
	return CreateWorldParentalInviteResponseFromJSONTyped(json, false);
}
export function CreateWorldParentalInviteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldParentalInviteResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldParentalInviteResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldParentalInviteResponseToJSON(value?: CreateWorldParentalInviteResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldParentalInviteResponseDataToJSON(value.data),
	};
}
