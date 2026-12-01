export interface UpdateLiveDestinationRequest {
	label?: string;
	rtmpUrl?: string;
	streamKey?: string;
	enabled?: boolean;
}
export function UpdateLiveDestinationRequestFromJSON(json: any): UpdateLiveDestinationRequest {
	return UpdateLiveDestinationRequestFromJSONTyped(json, false);
}
export function UpdateLiveDestinationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLiveDestinationRequest {
	if (json == null) return json;
	return {
		'label': json['label'] ?? undefined,
		'rtmpUrl': json['rtmpUrl'] ?? undefined,
		'streamKey': json['streamKey'] ?? undefined,
		'enabled': json['enabled'] ?? undefined,
	};
}
export function UpdateLiveDestinationRequestToJSON(value?: UpdateLiveDestinationRequest | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'rtmpUrl': value.rtmpUrl,
		'streamKey': value.streamKey,
		'enabled': value.enabled,
	};
}
