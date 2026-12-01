export interface UpdateWorldCapabilityWearRequest {
	slot: string;
	refId: string | null;
}
export function UpdateWorldCapabilityWearRequestFromJSON(json: any): UpdateWorldCapabilityWearRequest {
	return UpdateWorldCapabilityWearRequestFromJSONTyped(json, false);
}
export function UpdateWorldCapabilityWearRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldCapabilityWearRequest {
	if (json == null) return json;
	return {
		'slot': json['slot'],
		'refId': json['refId'],
	};
}
export function UpdateWorldCapabilityWearRequestToJSON(value?: UpdateWorldCapabilityWearRequest | null): any {
	if (value == null) return value;
	return {
		'slot': value.slot,
		'refId': value.refId,
	};
}
