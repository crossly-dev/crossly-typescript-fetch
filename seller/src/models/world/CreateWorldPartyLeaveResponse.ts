import { CreateWorldPartyLeaveResponseData, CreateWorldPartyLeaveResponseDataFromJSON, CreateWorldPartyLeaveResponseDataToJSON } from './CreateWorldPartyLeaveResponseData.ts';
export interface CreateWorldPartyLeaveResponse {
	data: CreateWorldPartyLeaveResponseData;
}
export function CreateWorldPartyLeaveResponseFromJSON(json: any): CreateWorldPartyLeaveResponse {
	return CreateWorldPartyLeaveResponseFromJSONTyped(json, false);
}
export function CreateWorldPartyLeaveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyLeaveResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldPartyLeaveResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldPartyLeaveResponseToJSON(value?: CreateWorldPartyLeaveResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldPartyLeaveResponseDataToJSON(value.data),
	};
}
