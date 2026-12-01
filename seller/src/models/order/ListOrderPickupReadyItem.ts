import { ListOrderPickupReadyItemOrders, ListOrderPickupReadyItemOrdersFromJSON, ListOrderPickupReadyItemOrdersToJSON } from './ListOrderPickupReadyItemOrders.ts';
export interface ListOrderPickupReadyItem {
	carrier: string;
	orders: Array<ListOrderPickupReadyItemOrders>;
}
export function ListOrderPickupReadyItemFromJSON(json: any): ListOrderPickupReadyItem {
	return ListOrderPickupReadyItemFromJSONTyped(json, false);
}
export function ListOrderPickupReadyItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderPickupReadyItem {
	if (json == null) return json;
	return {
		'carrier': json['carrier'],
		'orders': ((json['orders'] as Array<any>).map(ListOrderPickupReadyItemOrdersFromJSON)),
	};
}
export function ListOrderPickupReadyItemToJSON(value?: ListOrderPickupReadyItem | null): any {
	if (value == null) return value;
	return {
		'carrier': value.carrier,
		'orders': ((value.orders as Array<any>).map(ListOrderPickupReadyItemOrdersToJSON)),
	};
}
