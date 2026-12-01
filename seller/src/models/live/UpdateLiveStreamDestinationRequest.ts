export interface UpdateLiveStreamDestinationRequest {
	destinationIds: Array<string>;
}
export function UpdateLiveStreamDestinationRequestFromJSON(json: any): UpdateLiveStreamDestinationRequest {
	return UpdateLiveStreamDestinationRequestFromJSONTyped(json, false);
}
export function UpdateLiveStreamDestinationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLiveStreamDestinationRequest {
	if (json == null) return json;
	return {
		'destinationIds': json['destinationIds'],
	};
}
export function UpdateLiveStreamDestinationRequestToJSON(value?: UpdateLiveStreamDestinationRequest | null): any {
	if (value == null) return value;
	return {
		'destinationIds': value.destinationIds,
	};
}
