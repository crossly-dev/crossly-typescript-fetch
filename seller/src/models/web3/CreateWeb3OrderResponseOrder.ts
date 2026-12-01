import { exists } from '../../runtime.ts';
import { CreateWeb3OrderResponseOrderBundle, CreateWeb3OrderResponseOrderBundleFromJSON, CreateWeb3OrderResponseOrderBundleToJSON } from './CreateWeb3OrderResponseOrderBundle.ts';
import { CreateWeb3OrderResponseOrderCriteria, CreateWeb3OrderResponseOrderCriteriaFromJSON, CreateWeb3OrderResponseOrderCriteriaToJSON } from './CreateWeb3OrderResponseOrderCriteria.ts';
export interface CreateWeb3OrderResponseOrder {
	id: string;
	createdAt: Date;
	updatedAt: Date;
	userId?: string | null;
	status: CreateWeb3OrderResponseOrderStatusEnum;
	currency: string;
	storefrontId?: string | null;
	kind: CreateWeb3OrderResponseOrderKindEnum;
	quantity: number;
	inventoryItemId?: string | null;
	bundle?: Array<CreateWeb3OrderResponseOrderBundle> | null;
	lastCheckedAt?: Date | null;
	marketplace: string;
	tokenId?: string | null;
	externalUrl?: string | null;
	chain: string;
	contract: string;
	orderHash: string;
	walletId?: string | null;
	maker: string;
	priceWei: string;
	endPriceWei?: string | null;
	startTime: Date;
	endTime: Date;
	signature: string;
	statusReason?: string | null;
	itemName?: string | null;
	itemImage?: string | null;
	collectionName?: string | null;
	taker?: string | null;
	filledTx?: string | null;
	filledAt?: Date | null;
	criteria?: CreateWeb3OrderResponseOrderCriteria | null;
	reservedFor?: string | null;
}
export enum CreateWeb3OrderResponseOrderStatusEnum {
	Expired = 'expired',
	Cancelled = 'cancelled',
	Open = 'open',
	Filled = 'filled',
	Invalid = 'invalid'
}/**
*/
export enum CreateWeb3OrderResponseOrderKindEnum {
	Listing = 'listing',
	Bundle = 'bundle',
	Offer = 'offer',
	PrivateListing = 'private_listing',
	CollectionOffer = 'collection_offer',
	TraitOffer = 'trait_offer'
}
export function CreateWeb3OrderResponseOrderFromJSON(json: any): CreateWeb3OrderResponseOrder {
	return CreateWeb3OrderResponseOrderFromJSONTyped(json, false);
}
export function CreateWeb3OrderResponseOrderFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3OrderResponseOrder {
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'updatedAt': (new Date(json['updatedAt'])),
		'userId': json['userId'] ?? undefined,
		'status': json['status'],
		'currency': json['currency'],
		'storefrontId': json['storefrontId'] ?? undefined,
		'kind': json['kind'],
		'quantity': json['quantity'],
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'bundle': !exists(json, 'bundle') ? undefined : (json['bundle'] === null ? null : (json['bundle'] as Array<any>).map(CreateWeb3OrderResponseOrderBundleFromJSON)),
		'lastCheckedAt': !exists(json, 'lastCheckedAt') ? undefined : (json['lastCheckedAt'] === null ? null : new Date(json['lastCheckedAt'])),
		'marketplace': json['marketplace'],
		'tokenId': json['tokenId'] ?? undefined,
		'externalUrl': json['externalUrl'] ?? undefined,
		'chain': json['chain'],
		'contract': json['contract'],
		'orderHash': json['orderHash'],
		'walletId': json['walletId'] ?? undefined,
		'maker': json['maker'],
		'priceWei': json['priceWei'],
		'endPriceWei': json['endPriceWei'] ?? undefined,
		'startTime': (new Date(json['startTime'])),
		'endTime': (new Date(json['endTime'])),
		'signature': json['signature'],
		'statusReason': json['statusReason'] ?? undefined,
		'itemName': json['itemName'] ?? undefined,
		'itemImage': json['itemImage'] ?? undefined,
		'collectionName': json['collectionName'] ?? undefined,
		'taker': json['taker'] ?? undefined,
		'filledTx': json['filledTx'] ?? undefined,
		'filledAt': !exists(json, 'filledAt') ? undefined : (json['filledAt'] === null ? null : new Date(json['filledAt'])),
		'criteria': !exists(json, 'criteria') ? undefined : CreateWeb3OrderResponseOrderCriteriaFromJSON(json['criteria']),
		'reservedFor': json['reservedFor'] ?? undefined,
	};
}
export function CreateWeb3OrderResponseOrderToJSON(value?: CreateWeb3OrderResponseOrder | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'updatedAt': (value.updatedAt.toISOString()),
		'userId': value.userId,
		'status': value.status,
		'currency': value.currency,
		'storefrontId': value.storefrontId,
		'kind': value.kind,
		'quantity': value.quantity,
		'inventoryItemId': value.inventoryItemId,
		'bundle': value.bundle === undefined ? undefined : (value.bundle === null ? null : (value.bundle as Array<any>).map(CreateWeb3OrderResponseOrderBundleToJSON)),
		'lastCheckedAt': value.lastCheckedAt === undefined ? undefined : (value.lastCheckedAt === null ? null : value.lastCheckedAt.toISOString()),
		'marketplace': value.marketplace,
		'tokenId': value.tokenId,
		'externalUrl': value.externalUrl,
		'chain': value.chain,
		'contract': value.contract,
		'orderHash': value.orderHash,
		'walletId': value.walletId,
		'maker': value.maker,
		'priceWei': value.priceWei,
		'endPriceWei': value.endPriceWei,
		'startTime': (value.startTime.toISOString()),
		'endTime': (value.endTime.toISOString()),
		'signature': value.signature,
		'statusReason': value.statusReason,
		'itemName': value.itemName,
		'itemImage': value.itemImage,
		'collectionName': value.collectionName,
		'taker': value.taker,
		'filledTx': value.filledTx,
		'filledAt': value.filledAt === undefined ? undefined : (value.filledAt === null ? null : value.filledAt.toISOString()),
		'criteria': CreateWeb3OrderResponseOrderCriteriaToJSON(value.criteria),
		'reservedFor': value.reservedFor,
	};
}
