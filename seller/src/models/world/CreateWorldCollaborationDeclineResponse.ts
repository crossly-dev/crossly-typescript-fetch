import { CreateWorldCollaborationDeclineResponseData, CreateWorldCollaborationDeclineResponseDataFromJSON, CreateWorldCollaborationDeclineResponseDataToJSON } from './CreateWorldCollaborationDeclineResponseData.ts';
export interface CreateWorldCollaborationDeclineResponse {
	data: CreateWorldCollaborationDeclineResponseData;
}
export function CreateWorldCollaborationDeclineResponseFromJSON(json: any): CreateWorldCollaborationDeclineResponse {
	return CreateWorldCollaborationDeclineResponseFromJSONTyped(json, false);
}
export function CreateWorldCollaborationDeclineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldCollaborationDeclineResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldCollaborationDeclineResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldCollaborationDeclineResponseToJSON(value?: CreateWorldCollaborationDeclineResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldCollaborationDeclineResponseDataToJSON(value.data),
	};
}
