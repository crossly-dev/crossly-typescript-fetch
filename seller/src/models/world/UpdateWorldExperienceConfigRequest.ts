export interface UpdateWorldExperienceConfigRequest {
	values?: { [key: string]: any; };
	rules?: Array<any>;
	/** The version you loaded; a newer save elsewhere answers 409 config_conflict. */
	baseVersion?: number;
	note?: string;
}
export function UpdateWorldExperienceConfigRequestFromJSON(json: any): UpdateWorldExperienceConfigRequest {
	return UpdateWorldExperienceConfigRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperienceConfigRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceConfigRequest {
	if (json == null) return json;
	return {
		'values': json['values'] ?? undefined,
		'rules': json['rules'] ?? undefined,
		'baseVersion': json['baseVersion'] ?? undefined,
		'note': json['note'] ?? undefined,
	};
}
export function UpdateWorldExperienceConfigRequestToJSON(value?: UpdateWorldExperienceConfigRequest | null): any {
	if (value == null) return value;
	return {
		'values': value.values,
		'rules': value.rules,
		'baseVersion': value.baseVersion,
		'note': value.note,
	};
}
