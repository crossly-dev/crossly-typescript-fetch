export interface CreateWorldExperienceNotificationRequest {
	templateKey: string;
	sub?: string;
	subs?: Array<string>;
	vars?: { [key: string]: any; };
}
export function CreateWorldExperienceNotificationRequestFromJSON(json: any): CreateWorldExperienceNotificationRequest {
	return CreateWorldExperienceNotificationRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceNotificationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceNotificationRequest {
	if (json == null) return json;
	return {
		'templateKey': json['templateKey'],
		'sub': json['sub'] ?? undefined,
		'subs': json['subs'] ?? undefined,
		'vars': json['vars'] ?? undefined,
	};
}
export function CreateWorldExperienceNotificationRequestToJSON(value?: CreateWorldExperienceNotificationRequest | null): any {
	if (value == null) return value;
	return {
		'templateKey': value.templateKey,
		'sub': value.sub,
		'subs': value.subs,
		'vars': value.vars,
	};
}
