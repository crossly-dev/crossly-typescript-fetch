export interface GetVaultMarketProofOfReserveResponseLatestAnchor {
	anchored: boolean;
	signature?: string | null;
	signer?: string | null;
	cluster?: string | null;
	at?: string;
	explorerUrl?: string;
	reason?: GetVaultMarketProofOfReserveResponseLatestAnchorReasonEnum;
}
export enum GetVaultMarketProofOfReserveResponseLatestAnchorReasonEnum {
	Off = 'off',
	Pending = 'pending',
	Retrying = 'retrying'
}
export function GetVaultMarketProofOfReserveResponseLatestAnchorFromJSON(json: any): GetVaultMarketProofOfReserveResponseLatestAnchor {
	return GetVaultMarketProofOfReserveResponseLatestAnchorFromJSONTyped(json, false);
}
export function GetVaultMarketProofOfReserveResponseLatestAnchorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProofOfReserveResponseLatestAnchor {
	if (json == null) return json;
	return {
		'anchored': json['anchored'],
		'signature': json['signature'] ?? undefined,
		'signer': json['signer'] ?? undefined,
		'cluster': json['cluster'] ?? undefined,
		'at': json['at'] ?? undefined,
		'explorerUrl': json['explorerUrl'] ?? undefined,
		'reason': json['reason'] ?? undefined,
	};
}
export function GetVaultMarketProofOfReserveResponseLatestAnchorToJSON(value?: GetVaultMarketProofOfReserveResponseLatestAnchor | null): any {
	if (value == null) return value;
	return {
		'anchored': value.anchored,
		'signature': value.signature,
		'signer': value.signer,
		'cluster': value.cluster,
		'at': value.at,
		'explorerUrl': value.explorerUrl,
		'reason': value.reason,
	};
}
