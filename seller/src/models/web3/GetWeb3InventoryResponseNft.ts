import { exists } from '../../runtime.ts';
import { GetWeb3InventoryResponseNftListings, GetWeb3InventoryResponseNftListingsFromJSON, GetWeb3InventoryResponseNftListingsToJSON } from './GetWeb3InventoryResponseNftListings.ts';
import { GetWeb3InventoryResponseNftRecentSales, GetWeb3InventoryResponseNftRecentSalesFromJSON, GetWeb3InventoryResponseNftRecentSalesToJSON } from './GetWeb3InventoryResponseNftRecentSales.ts';
export interface GetWeb3InventoryResponseNft {
	chain: GetWeb3InventoryResponseNftChainEnum;
	contract: string;
	tokenId: string;
	standard: string;
	balance: number;
	collectionName?: string | null;
	wallet?: string | null;
	removedAt?: Date | null;
	/** Crossly Web3 item page — where it is listed, priced and cross-listed. */
	path: string;
	listings: Array<GetWeb3InventoryResponseNftListings>;
	recentSales: Array<GetWeb3InventoryResponseNftRecentSales>;
}
export enum GetWeb3InventoryResponseNftChainEnum {
	Ethereum = 'ethereum',
	Base = 'base',
	Polygon = 'polygon',
	Arbitrum = 'arbitrum',
	Optimism = 'optimism',
	Solana = 'solana'
}
export function GetWeb3InventoryResponseNftFromJSON(json: any): GetWeb3InventoryResponseNft {
	return GetWeb3InventoryResponseNftFromJSONTyped(json, false);
}
export function GetWeb3InventoryResponseNftFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3InventoryResponseNft {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'contract': json['contract'],
		'tokenId': json['tokenId'],
		'standard': json['standard'],
		'balance': json['balance'],
		'collectionName': json['collectionName'] ?? undefined,
		'wallet': json['wallet'] ?? undefined,
		'removedAt': !exists(json, 'removedAt') ? undefined : (json['removedAt'] === null ? null : new Date(json['removedAt'])),
		'path': json['path'],
		'listings': ((json['listings'] as Array<any>).map(GetWeb3InventoryResponseNftListingsFromJSON)),
		'recentSales': ((json['recentSales'] as Array<any>).map(GetWeb3InventoryResponseNftRecentSalesFromJSON)),
	};
}
export function GetWeb3InventoryResponseNftToJSON(value?: GetWeb3InventoryResponseNft | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'contract': value.contract,
		'tokenId': value.tokenId,
		'standard': value.standard,
		'balance': value.balance,
		'collectionName': value.collectionName,
		'wallet': value.wallet,
		'removedAt': value.removedAt === undefined ? undefined : (value.removedAt === null ? null : value.removedAt.toISOString()),
		'path': value.path,
		'listings': ((value.listings as Array<any>).map(GetWeb3InventoryResponseNftListingsToJSON)),
		'recentSales': ((value.recentSales as Array<any>).map(GetWeb3InventoryResponseNftRecentSalesToJSON)),
	};
}
