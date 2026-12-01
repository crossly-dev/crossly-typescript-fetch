export interface UpdateWorldExperienceMemoryMapResponseData {
	key: string;
	version: number;
	expiresAt: string;
}
export function UpdateWorldExperienceMemoryMapResponseDataFromJSON(json: any): UpdateWorldExperienceMemoryMapResponseData {
	return UpdateWorldExperienceMemoryMapResponseDataFromJSONTyped(json, false);
}
export function UpdateWorldExperienceMemoryMapResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceMemoryMapResponseData {
	if (json == null) return json;
	return {
		'key': json['key'],
		'version': json['version'],
		'expiresAt': json['expiresAt'],
	};
}
export function UpdateWorldExperienceMemoryMapResponseDataToJSON(value?: UpdateWorldExperienceMemoryMapResponseData | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'version': value.version,
		'expiresAt': value.expiresAt,
	};
}
