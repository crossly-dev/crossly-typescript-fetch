export interface CreateWorldSpaceEventRsvpRequest {
	going: boolean;
}
export function CreateWorldSpaceEventRsvpRequestFromJSON(json: any): CreateWorldSpaceEventRsvpRequest {
	return CreateWorldSpaceEventRsvpRequestFromJSONTyped(json, false);
}
export function CreateWorldSpaceEventRsvpRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceEventRsvpRequest {
	if (json == null) return json;
	return {
		'going': json['going'],
	};
}
export function CreateWorldSpaceEventRsvpRequestToJSON(value?: CreateWorldSpaceEventRsvpRequest | null): any {
	if (value == null) return value;
	return {
		'going': value.going,
	};
}
