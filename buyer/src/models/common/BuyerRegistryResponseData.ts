import { BuyerRegistryResponseDataItems, BuyerRegistryResponseDataItemsFromJSON, BuyerRegistryResponseDataItemsToJSON } from './BuyerRegistryResponseDataItems.ts';
export interface BuyerRegistryResponseData {
	items: Array<BuyerRegistryResponseDataItems>;
	wishlistId?: string | null;
	shipAddressId?: string | null;
	id: string;
	title: string;
	kind: string;
	eventDate?: string | null;
	message?: string | null;
	registrantName: string;
	token: string;
	mine: boolean;
	canShip: boolean;
}
export function BuyerRegistryResponseDataFromJSON(json: any): BuyerRegistryResponseData {
	return BuyerRegistryResponseDataFromJSONTyped(json, false);
}
export function BuyerRegistryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerRegistryResponseData {
	if (json == null) return json;
	return {
		'items': ((json['items'] as Array<any>).map(BuyerRegistryResponseDataItemsFromJSON)),
		'wishlistId': json['wishlistId'] ?? undefined,
		'shipAddressId': json['shipAddressId'] ?? undefined,
		'id': json['id'],
		'title': json['title'],
		'kind': json['kind'],
		'eventDate': json['eventDate'] ?? undefined,
		'message': json['message'] ?? undefined,
		'registrantName': json['registrantName'],
		'token': json['token'],
		'mine': json['mine'],
		'canShip': json['canShip'],
	};
}
export function BuyerRegistryResponseDataToJSON(value?: BuyerRegistryResponseData | null): any {
	if (value == null) return value;
	return {
		'items': ((value.items as Array<any>).map(BuyerRegistryResponseDataItemsToJSON)),
		'wishlistId': value.wishlistId,
		'shipAddressId': value.shipAddressId,
		'id': value.id,
		'title': value.title,
		'kind': value.kind,
		'eventDate': value.eventDate,
		'message': value.message,
		'registrantName': value.registrantName,
		'token': value.token,
		'mine': value.mine,
		'canShip': value.canShip,
	};
}
