import { exists } from '../../runtime.ts';
import { CreateWeb3LaunchRequestHolderPerksItem, CreateWeb3LaunchRequestHolderPerksItemFromJSON, CreateWeb3LaunchRequestHolderPerksItemToJSON } from './CreateWeb3LaunchRequestHolderPerksItem.ts';
export interface CreateWeb3LaunchRequest {
	chain: CreateWeb3LaunchRequestChainEnum;
	name: string;
	symbol: string;
	maxSupply: number;
	priceWei: string;
	publicStart: string;
	ownerAddress?: string | null;
	description?: string | null;
	imageUrl?: string | null;
	holderStart?: string | null;
	endTime?: string | null;
	holderGate?: string | null;
	maxPerWallet?: number;
	royaltyBps?: number;
	/** Creator Studio (migration 1163): the card set this collection takes on chain, or the creations it mints. */
	cardSetId?: string | null;
	creationRefs?: Array<string>;
	/** Migration 1178 (R-studio-15): the mint flow's Holder perks step. Changed later on its own route. */
	holderPerks?: Array<CreateWeb3LaunchRequestHolderPerksItem>;
}
export enum CreateWeb3LaunchRequestChainEnum {
	Ethereum = 'ethereum',
	Base = 'base',
	Polygon = 'polygon',
	Arbitrum = 'arbitrum',
	Optimism = 'optimism',
	Solana = 'solana'
}
export function CreateWeb3LaunchRequestFromJSON(json: any): CreateWeb3LaunchRequest {
	return CreateWeb3LaunchRequestFromJSONTyped(json, false);
}
export function CreateWeb3LaunchRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3LaunchRequest {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'name': json['name'],
		'symbol': json['symbol'],
		'maxSupply': json['maxSupply'],
		'priceWei': json['priceWei'],
		'publicStart': json['publicStart'],
		'ownerAddress': json['ownerAddress'] ?? undefined,
		'description': json['description'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'holderStart': json['holderStart'] ?? undefined,
		'endTime': json['endTime'] ?? undefined,
		'holderGate': json['holderGate'] ?? undefined,
		'maxPerWallet': json['maxPerWallet'] ?? undefined,
		'royaltyBps': json['royaltyBps'] ?? undefined,
		'cardSetId': json['cardSetId'] ?? undefined,
		'creationRefs': json['creationRefs'] ?? undefined,
		'holderPerks': !exists(json, 'holderPerks') ? undefined : ((json['holderPerks'] as Array<any>).map(CreateWeb3LaunchRequestHolderPerksItemFromJSON)),
	};
}
export function CreateWeb3LaunchRequestToJSON(value?: CreateWeb3LaunchRequest | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'name': value.name,
		'symbol': value.symbol,
		'maxSupply': value.maxSupply,
		'priceWei': value.priceWei,
		'publicStart': value.publicStart,
		'ownerAddress': value.ownerAddress,
		'description': value.description,
		'imageUrl': value.imageUrl,
		'holderStart': value.holderStart,
		'endTime': value.endTime,
		'holderGate': value.holderGate,
		'maxPerWallet': value.maxPerWallet,
		'royaltyBps': value.royaltyBps,
		'cardSetId': value.cardSetId,
		'creationRefs': value.creationRefs,
		'holderPerks': value.holderPerks === undefined ? undefined : ((value.holderPerks as Array<any>).map(CreateWeb3LaunchRequestHolderPerksItemToJSON)),
	};
}
