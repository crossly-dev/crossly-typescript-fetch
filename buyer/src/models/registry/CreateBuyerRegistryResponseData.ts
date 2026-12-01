export interface CreateBuyerRegistryResponseData {
	id: string;
	createdAt: Date;
	updatedAt: Date;
	ownerUserId: string;
	kind: string;
	token: string;
	message?: string | null;
	wishlistId: string;
	eventDate?: string | null;
	shipAddressId?: string | null;
}
export function CreateBuyerRegistryResponseDataFromJSON(json: any): CreateBuyerRegistryResponseData {
	return CreateBuyerRegistryResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerRegistryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRegistryResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'updatedAt': (new Date(json['updatedAt'])),
		'ownerUserId': json['ownerUserId'],
		'kind': json['kind'],
		'token': json['token'],
		'message': json['message'] ?? undefined,
		'wishlistId': json['wishlistId'],
		'eventDate': json['eventDate'] ?? undefined,
		'shipAddressId': json['shipAddressId'] ?? undefined,
	};
}
export function CreateBuyerRegistryResponseDataToJSON(value?: CreateBuyerRegistryResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'updatedAt': (value.updatedAt.toISOString()),
		'ownerUserId': value.ownerUserId,
		'kind': value.kind,
		'token': value.token,
		'message': value.message,
		'wishlistId': value.wishlistId,
		'eventDate': value.eventDate,
		'shipAddressId': value.shipAddressId,
	};
}
