export interface CreateEmailProviderRequest {
	provider: string;
	fromEmail: string;
	label?: string;
	fromName?: string | null;
	replyTo?: string | null;
	config?: { [key: string]: any; };
	makeDefault?: boolean;
}
export function CreateEmailProviderRequestFromJSON(json: any): CreateEmailProviderRequest {
	return CreateEmailProviderRequestFromJSONTyped(json, false);
}
export function CreateEmailProviderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmailProviderRequest {
	if (json == null) return json;
	return {
		'provider': json['provider'],
		'fromEmail': json['fromEmail'],
		'label': json['label'] ?? undefined,
		'fromName': json['fromName'] ?? undefined,
		'replyTo': json['replyTo'] ?? undefined,
		'config': json['config'] ?? undefined,
		'makeDefault': json['makeDefault'] ?? undefined,
	};
}
export function CreateEmailProviderRequestToJSON(value?: CreateEmailProviderRequest | null): any {
	if (value == null) return value;
	return {
		'provider': value.provider,
		'fromEmail': value.fromEmail,
		'label': value.label,
		'fromName': value.fromName,
		'replyTo': value.replyTo,
		'config': value.config,
		'makeDefault': value.makeDefault,
	};
}
