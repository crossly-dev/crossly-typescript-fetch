import { CreateInboxCannedResponseResponseCannedResponse, CreateInboxCannedResponseResponseCannedResponseFromJSON, CreateInboxCannedResponseResponseCannedResponseToJSON } from './CreateInboxCannedResponseResponseCannedResponse.ts';
export interface GetInboxCannedResponseResponse {
	cannedResponses: Array<CreateInboxCannedResponseResponseCannedResponse>;
}
export function GetInboxCannedResponseResponseFromJSON(json: any): GetInboxCannedResponseResponse {
	return GetInboxCannedResponseResponseFromJSONTyped(json, false);
}
export function GetInboxCannedResponseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInboxCannedResponseResponse {
	if (json == null) return json;
	return {
		'cannedResponses': ((json['cannedResponses'] as Array<any>).map(CreateInboxCannedResponseResponseCannedResponseFromJSON)),
	};
}
export function GetInboxCannedResponseResponseToJSON(value?: GetInboxCannedResponseResponse | null): any {
	if (value == null) return value;
	return {
		'cannedResponses': ((value.cannedResponses as Array<any>).map(CreateInboxCannedResponseResponseCannedResponseToJSON)),
	};
}
