export interface GetVaultMarketProofOfReserveByDayResponseAnchor {
	anchored: boolean;
	signature?: string | null;
	signer?: string | null;
	cluster?: string | null;
	at?: string;
	explorerUrl?: string;
	reason?: GetVaultMarketProofOfReserveByDayResponseAnchorReasonEnum;
}
export enum GetVaultMarketProofOfReserveByDayResponseAnchorReasonEnum {
	Off = 'off',
	Pending = 'pending',
	Retrying = 'retrying'
}
export function GetVaultMarketProofOfReserveByDayResponseAnchorFromJSON(json: any): GetVaultMarketProofOfReserveByDayResponseAnchor {
	return GetVaultMarketProofOfReserveByDayResponseAnchorFromJSONTyped(json, false);
}
export function GetVaultMarketProofOfReserveByDayResponseAnchorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProofOfReserveByDayResponseAnchor {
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
export function GetVaultMarketProofOfReserveByDayResponseAnchorToJSON(value?: GetVaultMarketProofOfReserveByDayResponseAnchor | null): any {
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
