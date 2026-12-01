import { exists } from '../../runtime.ts';
import { ListVaultMarketSupplyDepositsItemExit, ListVaultMarketSupplyDepositsItemExitFromJSON, ListVaultMarketSupplyDepositsItemExitToJSON } from './ListVaultMarketSupplyDepositsItemExit.ts';
export interface ListVaultMarketSupplyDepositsItem {
	id: string;
	storefrontId?: string | null;
	vaultItemId: string;
	inventoryItemId?: string | null;
	batchId?: string | null;
	partnerId?: string | null;
	bookKey: string;
	status: ListVaultMarketSupplyDepositsItemStatusEnum;
	unitStatus: string;
	lendEnabled: boolean;
	name?: string | null;
	imageUrl?: string | null;
	variantLabel?: string | null;
	autoListBps?: number | null;
	lendWhenIdle: boolean;
	setupNote?: string | null;
	setUpAt?: string | null;
	channelPlatform?: string | null;
	channelSoldAt?: string | null;
	outboundTracking?: string | null;
	exit?: ListVaultMarketSupplyDepositsItemExit | null;
	createdAt: string;
}
export enum ListVaultMarketSupplyDepositsItemStatusEnum {
	Stored = 'stored',
	Cancelled = 'cancelled',
	Listed = 'listed',
	Shipped = 'shipped',
	Inbound = 'inbound',
	SoldOnBook = 'sold_on_book',
	ChannelSold = 'channel_sold'
}
export function ListVaultMarketSupplyDepositsItemFromJSON(json: any): ListVaultMarketSupplyDepositsItem {
	return ListVaultMarketSupplyDepositsItemFromJSONTyped(json, false);
}
export function ListVaultMarketSupplyDepositsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSupplyDepositsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'storefrontId': json['storefrontId'] ?? undefined,
		'vaultItemId': json['vaultItemId'],
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'batchId': json['batchId'] ?? undefined,
		'partnerId': json['partnerId'] ?? undefined,
		'bookKey': json['bookKey'],
		'status': json['status'],
		'unitStatus': json['unitStatus'],
		'lendEnabled': json['lendEnabled'],
		'name': json['name'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'variantLabel': json['variantLabel'] ?? undefined,
		'autoListBps': json['autoListBps'] ?? undefined,
		'lendWhenIdle': json['lendWhenIdle'],
		'setupNote': json['setupNote'] ?? undefined,
		'setUpAt': json['setUpAt'] ?? undefined,
		'channelPlatform': json['channelPlatform'] ?? undefined,
		'channelSoldAt': json['channelSoldAt'] ?? undefined,
		'outboundTracking': json['outboundTracking'] ?? undefined,
		'exit': !exists(json, 'exit') ? undefined : ListVaultMarketSupplyDepositsItemExitFromJSON(json['exit']),
		'createdAt': json['createdAt'],
	};
}
export function ListVaultMarketSupplyDepositsItemToJSON(value?: ListVaultMarketSupplyDepositsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'storefrontId': value.storefrontId,
		'vaultItemId': value.vaultItemId,
		'inventoryItemId': value.inventoryItemId,
		'batchId': value.batchId,
		'partnerId': value.partnerId,
		'bookKey': value.bookKey,
		'status': value.status,
		'unitStatus': value.unitStatus,
		'lendEnabled': value.lendEnabled,
		'name': value.name,
		'imageUrl': value.imageUrl,
		'variantLabel': value.variantLabel,
		'autoListBps': value.autoListBps,
		'lendWhenIdle': value.lendWhenIdle,
		'setupNote': value.setupNote,
		'setUpAt': value.setUpAt,
		'channelPlatform': value.channelPlatform,
		'channelSoldAt': value.channelSoldAt,
		'outboundTracking': value.outboundTracking,
		'exit': ListVaultMarketSupplyDepositsItemExitToJSON(value.exit),
		'createdAt': value.createdAt,
	};
}
