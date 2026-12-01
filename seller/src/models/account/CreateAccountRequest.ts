export interface CreateAccountRequest {
	platform: string;
	label?: string;
	acceptOverage?: boolean;
}
export function CreateAccountRequestFromJSON(json: any): CreateAccountRequest {
	return CreateAccountRequestFromJSONTyped(json, false);
}
export function CreateAccountRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAccountRequest {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'label': json['label'] ?? undefined,
		'acceptOverage': json['acceptOverage'] ?? undefined,
	};
}
export function CreateAccountRequestToJSON(value?: CreateAccountRequest | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'label': value.label,
		'acceptOverage': value.acceptOverage,
	};
}
