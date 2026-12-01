export interface UpdatePrintMailCredentialRequest {
	label?: string;
	returnAddress?: { [key: string]: any; } | null;
	piecePriceCents?: { [key: string]: any; };
}
export function UpdatePrintMailCredentialRequestFromJSON(json: any): UpdatePrintMailCredentialRequest {
	return UpdatePrintMailCredentialRequestFromJSONTyped(json, false);
}
export function UpdatePrintMailCredentialRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePrintMailCredentialRequest {
	if (json == null) return json;
	return {
		'label': json['label'] ?? undefined,
		'returnAddress': json['returnAddress'] ?? undefined,
		'piecePriceCents': json['piecePriceCents'] ?? undefined,
	};
}
export function UpdatePrintMailCredentialRequestToJSON(value?: UpdatePrintMailCredentialRequest | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'returnAddress': value.returnAddress,
		'piecePriceCents': value.piecePriceCents,
	};
}
