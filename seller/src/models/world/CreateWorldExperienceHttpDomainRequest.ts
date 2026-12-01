export interface CreateWorldExperienceHttpDomainRequest {
	domain: string;
	reason?: string;
}
export function CreateWorldExperienceHttpDomainRequestFromJSON(json: any): CreateWorldExperienceHttpDomainRequest {
	return CreateWorldExperienceHttpDomainRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceHttpDomainRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceHttpDomainRequest {
	if (json == null) return json;
	return {
		'domain': json['domain'],
		'reason': json['reason'] ?? undefined,
	};
}
export function CreateWorldExperienceHttpDomainRequestToJSON(value?: CreateWorldExperienceHttpDomainRequest | null): any {
	if (value == null) return value;
	return {
		'domain': value.domain,
		'reason': value.reason,
	};
}
