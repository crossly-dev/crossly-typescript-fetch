export interface GetVaultMarketProofOfReserveResponseAnchoring {
	on: boolean;
	signer?: string | null;
	memoFormat: string;
}
export function GetVaultMarketProofOfReserveResponseAnchoringFromJSON(json: any): GetVaultMarketProofOfReserveResponseAnchoring {
	return GetVaultMarketProofOfReserveResponseAnchoringFromJSONTyped(json, false);
}
export function GetVaultMarketProofOfReserveResponseAnchoringFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProofOfReserveResponseAnchoring {
	if (json == null) return json;
	return {
		'on': json['on'],
		'signer': json['signer'] ?? undefined,
		'memoFormat': json['memoFormat'],
	};
}
export function GetVaultMarketProofOfReserveResponseAnchoringToJSON(value?: GetVaultMarketProofOfReserveResponseAnchoring | null): any {
	if (value == null) return value;
	return {
		'on': value.on,
		'signer': value.signer,
		'memoFormat': value.memoFormat,
	};
}
