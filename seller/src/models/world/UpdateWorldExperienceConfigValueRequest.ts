export interface UpdateWorldExperienceConfigValueRequest {
	set?: { [key: string]: any; };
	remove?: Array<string>;
	note?: string;
}
export function UpdateWorldExperienceConfigValueRequestFromJSON(json: any): UpdateWorldExperienceConfigValueRequest {
	return UpdateWorldExperienceConfigValueRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperienceConfigValueRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceConfigValueRequest {
	if (json == null) return json;
	return {
		'set': json['set'] ?? undefined,
		'remove': json['remove'] ?? undefined,
		'note': json['note'] ?? undefined,
	};
}
export function UpdateWorldExperienceConfigValueRequestToJSON(value?: UpdateWorldExperienceConfigValueRequest | null): any {
	if (value == null) return value;
	return {
		'set': value.set,
		'remove': value.remove,
		'note': value.note,
	};
}
