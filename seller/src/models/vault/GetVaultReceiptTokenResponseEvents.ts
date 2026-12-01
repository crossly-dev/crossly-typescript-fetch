export interface GetVaultReceiptTokenResponseEvents {
	kind: string;
	signature?: string | null;
	actor: string;
	at: string;
	explorerUrl?: string | null;
}
export function GetVaultReceiptTokenResponseEventsFromJSON(json: any): GetVaultReceiptTokenResponseEvents {
	return GetVaultReceiptTokenResponseEventsFromJSONTyped(json, false);
}
export function GetVaultReceiptTokenResponseEventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultReceiptTokenResponseEvents {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'signature': json['signature'] ?? undefined,
		'actor': json['actor'],
		'at': json['at'],
		'explorerUrl': json['explorerUrl'] ?? undefined,
	};
}
export function GetVaultReceiptTokenResponseEventsToJSON(value?: GetVaultReceiptTokenResponseEvents | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'signature': value.signature,
		'actor': value.actor,
		'at': value.at,
		'explorerUrl': value.explorerUrl,
	};
}
