export interface ListWeb3ApprovalsItem {
	chain: ListWeb3ApprovalsItemChainEnum;
	contract: string;
	collectionName?: string | null;
	wallet: string;
	operator: string;
	approved: boolean;
}
export enum ListWeb3ApprovalsItemChainEnum {
	Ethereum = 'ethereum',
	Base = 'base',
	Polygon = 'polygon',
	Arbitrum = 'arbitrum',
	Optimism = 'optimism',
	Solana = 'solana'
}
export function ListWeb3ApprovalsItemFromJSON(json: any): ListWeb3ApprovalsItem {
	return ListWeb3ApprovalsItemFromJSONTyped(json, false);
}
export function ListWeb3ApprovalsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3ApprovalsItem {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'contract': json['contract'],
		'collectionName': json['collectionName'] ?? undefined,
		'wallet': json['wallet'],
		'operator': json['operator'],
		'approved': json['approved'],
	};
}
export function ListWeb3ApprovalsItemToJSON(value?: ListWeb3ApprovalsItem | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'contract': value.contract,
		'collectionName': value.collectionName,
		'wallet': value.wallet,
		'operator': value.operator,
		'approved': value.approved,
	};
}
