import { ListBuyerLiveShipmentsItemOrders, ListBuyerLiveShipmentsItemOrdersFromJSON, ListBuyerLiveShipmentsItemOrdersToJSON } from './ListBuyerLiveShipmentsItemOrders.ts';
export interface ListBuyerLiveShipmentsItem {
	id: string;
	streamId: string;
	streamTitle: string;
	status: string;
	buyerName?: string | null;
	trackingNumber?: string | null;
	carrier?: string | null;
	labelUrl?: string | null;
	refundedPostageCents: number;
	orders: Array<ListBuyerLiveShipmentsItemOrders>;
}
export function ListBuyerLiveShipmentsItemFromJSON(json: any): ListBuyerLiveShipmentsItem {
	return ListBuyerLiveShipmentsItemFromJSONTyped(json, false);
}
export function ListBuyerLiveShipmentsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerLiveShipmentsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'streamId': json['streamId'],
		'streamTitle': json['streamTitle'],
		'status': json['status'],
		'buyerName': json['buyerName'] ?? undefined,
		'trackingNumber': json['trackingNumber'] ?? undefined,
		'carrier': json['carrier'] ?? undefined,
		'labelUrl': json['labelUrl'] ?? undefined,
		'refundedPostageCents': json['refundedPostageCents'],
		'orders': ((json['orders'] as Array<any>).map(ListBuyerLiveShipmentsItemOrdersFromJSON)),
	};
}
export function ListBuyerLiveShipmentsItemToJSON(value?: ListBuyerLiveShipmentsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'streamId': value.streamId,
		'streamTitle': value.streamTitle,
		'status': value.status,
		'buyerName': value.buyerName,
		'trackingNumber': value.trackingNumber,
		'carrier': value.carrier,
		'labelUrl': value.labelUrl,
		'refundedPostageCents': value.refundedPostageCents,
		'orders': ((value.orders as Array<any>).map(ListBuyerLiveShipmentsItemOrdersToJSON)),
	};
}
