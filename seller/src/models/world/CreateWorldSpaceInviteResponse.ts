import { CreateWorldSpaceInviteResponseData, CreateWorldSpaceInviteResponseDataFromJSON, CreateWorldSpaceInviteResponseDataToJSON } from './CreateWorldSpaceInviteResponseData.ts';
export interface CreateWorldSpaceInviteResponse {
	data: CreateWorldSpaceInviteResponseData;
}
export function CreateWorldSpaceInviteResponseFromJSON(json: any): CreateWorldSpaceInviteResponse {
	return CreateWorldSpaceInviteResponseFromJSONTyped(json, false);
}
export function CreateWorldSpaceInviteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceInviteResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldSpaceInviteResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldSpaceInviteResponseToJSON(value?: CreateWorldSpaceInviteResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldSpaceInviteResponseDataToJSON(value.data),
	};
}
