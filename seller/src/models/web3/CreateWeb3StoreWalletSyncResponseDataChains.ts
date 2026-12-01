export interface CreateWeb3StoreWalletSyncResponseDataChains {
	chain: CreateWeb3StoreWalletSyncResponseDataChainsChainEnum;
	found: number;
	complete: boolean;
	error?: string | null;
}
export enum CreateWeb3StoreWalletSyncResponseDataChainsChainEnum {
	Ethereum = 'ethereum',
	Base = 'base',
	Polygon = 'polygon',
	Arbitrum = 'arbitrum',
	Optimism = 'optimism',
	Solana = 'solana'
}
export function CreateWeb3StoreWalletSyncResponseDataChainsFromJSON(json: any): CreateWeb3StoreWalletSyncResponseDataChains {
	return CreateWeb3StoreWalletSyncResponseDataChainsFromJSONTyped(json, false);
}
export function CreateWeb3StoreWalletSyncResponseDataChainsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3StoreWalletSyncResponseDataChains {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'found': json['found'],
		'complete': json['complete'],
		'error': json['error'] ?? undefined,
	};
}
export function CreateWeb3StoreWalletSyncResponseDataChainsToJSON(value?: CreateWeb3StoreWalletSyncResponseDataChains | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'found': value.found,
		'complete': value.complete,
		'error': value.error,
	};
}
