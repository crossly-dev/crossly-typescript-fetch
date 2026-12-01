export interface CreatePrintMailCredentialRequest {
	provider: CreatePrintMailCredentialRequestProviderEnum;
	apiKey: string;
	label?: string;
	returnAddress?: { [key: string]: any; } | null;
	piecePriceCents?: { [key: string]: any; };
}
export enum CreatePrintMailCredentialRequestProviderEnum {
	Lob = 'lob',
	Postgrid = 'postgrid'
}
export function CreatePrintMailCredentialRequestFromJSON(json: any): CreatePrintMailCredentialRequest {
	return CreatePrintMailCredentialRequestFromJSONTyped(json, false);
}
export function CreatePrintMailCredentialRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailCredentialRequest {
	if (json == null) return json;
	return {
		'provider': json['provider'],
		'apiKey': json['apiKey'],
		'label': json['label'] ?? undefined,
		'returnAddress': json['returnAddress'] ?? undefined,
		'piecePriceCents': json['piecePriceCents'] ?? undefined,
	};
}
export function CreatePrintMailCredentialRequestToJSON(value?: CreatePrintMailCredentialRequest | null): any {
	if (value == null) return value;
	return {
		'provider': value.provider,
		'apiKey': value.apiKey,
		'label': value.label,
		'returnAddress': value.returnAddress,
		'piecePriceCents': value.piecePriceCents,
	};
}
