import { CreateInboxCannedResponseResponseCannedResponse, CreateInboxCannedResponseResponseCannedResponseFromJSON, CreateInboxCannedResponseResponseCannedResponseToJSON } from './CreateInboxCannedResponseResponseCannedResponse.ts';
export interface CreateInboxCannedResponseResponse {
	cannedResponse: CreateInboxCannedResponseResponseCannedResponse;
}
export function CreateInboxCannedResponseResponseFromJSON(json: any): CreateInboxCannedResponseResponse {
	return CreateInboxCannedResponseResponseFromJSONTyped(json, false);
}
export function CreateInboxCannedResponseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxCannedResponseResponse {
	if (json == null) return json;
	return {
		'cannedResponse': CreateInboxCannedResponseResponseCannedResponseFromJSON(json['cannedResponse']),
	};
}
export function CreateInboxCannedResponseResponseToJSON(value?: CreateInboxCannedResponseResponse | null): any {
	if (value == null) return value;
	return {
		'cannedResponse': CreateInboxCannedResponseResponseCannedResponseToJSON(value.cannedResponse),
	};
}
