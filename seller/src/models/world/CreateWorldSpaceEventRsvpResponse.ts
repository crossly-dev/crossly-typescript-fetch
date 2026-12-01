import { CreateWorldSpaceEventRsvpRequest, CreateWorldSpaceEventRsvpRequestFromJSON, CreateWorldSpaceEventRsvpRequestToJSON } from './CreateWorldSpaceEventRsvpRequest.ts';
export interface CreateWorldSpaceEventRsvpResponse {
	data: CreateWorldSpaceEventRsvpRequest;
}
export function CreateWorldSpaceEventRsvpResponseFromJSON(json: any): CreateWorldSpaceEventRsvpResponse {
	return CreateWorldSpaceEventRsvpResponseFromJSONTyped(json, false);
}
export function CreateWorldSpaceEventRsvpResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceEventRsvpResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldSpaceEventRsvpRequestFromJSON(json['data']),
	};
}
export function CreateWorldSpaceEventRsvpResponseToJSON(value?: CreateWorldSpaceEventRsvpResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldSpaceEventRsvpRequestToJSON(value.data),
	};
}
