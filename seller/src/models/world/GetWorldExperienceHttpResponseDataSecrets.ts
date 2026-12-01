export interface GetWorldExperienceHttpResponseDataSecrets {
	name: string;
	hosts: Array<string>;
	updatedAt: string;
	placeholder: string;
}
export function GetWorldExperienceHttpResponseDataSecretsFromJSON(json: any): GetWorldExperienceHttpResponseDataSecrets {
	return GetWorldExperienceHttpResponseDataSecretsFromJSONTyped(json, false);
}
export function GetWorldExperienceHttpResponseDataSecretsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceHttpResponseDataSecrets {
	if (json == null) return json;
	return {
		'name': json['name'],
		'hosts': json['hosts'],
		'updatedAt': json['updatedAt'],
		'placeholder': json['placeholder'],
	};
}
export function GetWorldExperienceHttpResponseDataSecretsToJSON(value?: GetWorldExperienceHttpResponseDataSecrets | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'hosts': value.hosts,
		'updatedAt': value.updatedAt,
		'placeholder': value.placeholder,
	};
}
