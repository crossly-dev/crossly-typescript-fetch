export interface UpdateWorldExperienceHttpSecretRequest {
	value: string;
	hosts?: Array<string>;
}
export function UpdateWorldExperienceHttpSecretRequestFromJSON(json: any): UpdateWorldExperienceHttpSecretRequest {
	return UpdateWorldExperienceHttpSecretRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperienceHttpSecretRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceHttpSecretRequest {
	if (json == null) return json;
	return {
		'value': json['value'],
		'hosts': json['hosts'] ?? undefined,
	};
}
export function UpdateWorldExperienceHttpSecretRequestToJSON(value?: UpdateWorldExperienceHttpSecretRequest | null): any {
	if (value == null) return value;
	return {
		'value': value.value,
		'hosts': value.hosts,
	};
}
