export interface CreateProfileShareCardRequestRef {
	key?: string;
	timeframe?: string;
}
export function CreateProfileShareCardRequestRefFromJSON(json: any): CreateProfileShareCardRequestRef {
	return CreateProfileShareCardRequestRefFromJSONTyped(json, false);
}
export function CreateProfileShareCardRequestRefFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProfileShareCardRequestRef {
	if (json == null) return json;
	return {
		'key': json['key'] ?? undefined,
		'timeframe': json['timeframe'] ?? undefined,
	};
}
export function CreateProfileShareCardRequestRefToJSON(value?: CreateProfileShareCardRequestRef | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'timeframe': value.timeframe,
	};
}
