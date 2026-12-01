export interface GetVaultReceiptResponseChain {
	ok: boolean;
	brokenAtSeq?: number | null;
	events: number;
}
export function GetVaultReceiptResponseChainFromJSON(json: any): GetVaultReceiptResponseChain {
	return GetVaultReceiptResponseChainFromJSONTyped(json, false);
}
export function GetVaultReceiptResponseChainFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultReceiptResponseChain {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'brokenAtSeq': json['brokenAtSeq'] ?? undefined,
		'events': json['events'],
	};
}
export function GetVaultReceiptResponseChainToJSON(value?: GetVaultReceiptResponseChain | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'brokenAtSeq': value.brokenAtSeq,
		'events': value.events,
	};
}
