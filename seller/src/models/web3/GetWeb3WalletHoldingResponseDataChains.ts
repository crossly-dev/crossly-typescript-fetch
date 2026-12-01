export interface GetWeb3WalletHoldingResponseDataChains {
	chain: string;
	found: number;
	complete: boolean;
	error?: string | null;
}
export function GetWeb3WalletHoldingResponseDataChainsFromJSON(json: any): GetWeb3WalletHoldingResponseDataChains {
	return GetWeb3WalletHoldingResponseDataChainsFromJSONTyped(json, false);
}
export function GetWeb3WalletHoldingResponseDataChainsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3WalletHoldingResponseDataChains {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'found': json['found'],
		'complete': json['complete'],
		'error': json['error'] ?? undefined,
	};
}
export function GetWeb3WalletHoldingResponseDataChainsToJSON(value?: GetWeb3WalletHoldingResponseDataChains | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'found': value.found,
		'complete': value.complete,
		'error': value.error,
	};
}
