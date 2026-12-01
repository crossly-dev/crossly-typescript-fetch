export interface UpdateWorldExperienceHttpSecretResponseData {
	name: string;
	hosts: Array<string>;
	updatedAt: string;
}
export function UpdateWorldExperienceHttpSecretResponseDataFromJSON(json: any): UpdateWorldExperienceHttpSecretResponseData {
	return UpdateWorldExperienceHttpSecretResponseDataFromJSONTyped(json, false);
}
export function UpdateWorldExperienceHttpSecretResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceHttpSecretResponseData {
	if (json == null) return json;
	return {
		'name': json['name'],
		'hosts': json['hosts'],
		'updatedAt': json['updatedAt'],
	};
}
export function UpdateWorldExperienceHttpSecretResponseDataToJSON(value?: UpdateWorldExperienceHttpSecretResponseData | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'hosts': value.hosts,
		'updatedAt': value.updatedAt,
	};
}
