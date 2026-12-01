export interface UpdateEmailProviderRequest {
	provider?: string;
	label?: string;
	fromEmail?: string;
	fromName?: string | null;
	replyTo?: string | null;
	config?: { [key: string]: any; };
	makeDefault?: boolean;
}
export function UpdateEmailProviderRequestFromJSON(json: any): UpdateEmailProviderRequest {
	return UpdateEmailProviderRequestFromJSONTyped(json, false);
}
export function UpdateEmailProviderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateEmailProviderRequest {
	if (json == null) return json;
	return {
		'provider': json['provider'] ?? undefined,
		'label': json['label'] ?? undefined,
		'fromEmail': json['fromEmail'] ?? undefined,
		'fromName': json['fromName'] ?? undefined,
		'replyTo': json['replyTo'] ?? undefined,
		'config': json['config'] ?? undefined,
		'makeDefault': json['makeDefault'] ?? undefined,
	};
}
export function UpdateEmailProviderRequestToJSON(value?: UpdateEmailProviderRequest | null): any {
	if (value == null) return value;
	return {
		'provider': value.provider,
		'label': value.label,
		'fromEmail': value.fromEmail,
		'fromName': value.fromName,
		'replyTo': value.replyTo,
		'config': value.config,
		'makeDefault': value.makeDefault,
	};
}
