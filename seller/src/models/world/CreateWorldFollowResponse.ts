import { CreateWeb3LaunchFollowCreatorResponse, CreateWeb3LaunchFollowCreatorResponseFromJSON, CreateWeb3LaunchFollowCreatorResponseToJSON } from '../web3/CreateWeb3LaunchFollowCreatorResponse.ts';
export interface CreateWorldFollowResponse {
	data: CreateWeb3LaunchFollowCreatorResponse;
}
export function CreateWorldFollowResponseFromJSON(json: any): CreateWorldFollowResponse {
	return CreateWorldFollowResponseFromJSONTyped(json, false);
}
export function CreateWorldFollowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldFollowResponse {
	if (json == null) return json;
	return {
		'data': CreateWeb3LaunchFollowCreatorResponseFromJSON(json['data']),
	};
}
export function CreateWorldFollowResponseToJSON(value?: CreateWorldFollowResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWeb3LaunchFollowCreatorResponseToJSON(value.data),
	};
}
