export interface CreateWorldExperienceBanRequest {
	sub: string;
	reason: string;
	duration?: any | null;
	displayReason?: string;
	applyToAlts?: boolean;
}
export function CreateWorldExperienceBanRequestFromJSON(json: any): CreateWorldExperienceBanRequest {
	return CreateWorldExperienceBanRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceBanRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceBanRequest {
	if (json == null) return json;
	return {
		'sub': json['sub'],
		'reason': json['reason'],
		'duration': json['duration'] ?? undefined,
		'displayReason': json['displayReason'] ?? undefined,
		'applyToAlts': json['applyToAlts'] ?? undefined,
	};
}
export function CreateWorldExperienceBanRequestToJSON(value?: CreateWorldExperienceBanRequest | null): any {
	if (value == null) return value;
	return {
		'sub': value.sub,
		'reason': value.reason,
		'duration': value.duration,
		'displayReason': value.displayReason,
		'applyToAlts': value.applyToAlts,
	};
}
