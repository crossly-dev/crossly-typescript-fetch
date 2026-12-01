export interface CreateBuyerRegistryRequest {
	title?: string;
	kind?: CreateBuyerRegistryRequestKindEnum;
	eventDate?: string | null;
	message?: string | null;
	shipAddressId?: string | null;
}
export enum CreateBuyerRegistryRequestKindEnum {
	Other = 'other',
	Birthday = 'birthday',
	Wedding = 'wedding',
	Baby = 'baby',
	Housewarming = 'housewarming',
	Graduation = 'graduation'
}
export function CreateBuyerRegistryRequestFromJSON(json: any): CreateBuyerRegistryRequest {
	return CreateBuyerRegistryRequestFromJSONTyped(json, false);
}
export function CreateBuyerRegistryRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRegistryRequest {
	if (json == null) return json;
	return {
		'title': json['title'] ?? undefined,
		'kind': json['kind'] ?? undefined,
		'eventDate': json['eventDate'] ?? undefined,
		'message': json['message'] ?? undefined,
		'shipAddressId': json['shipAddressId'] ?? undefined,
	};
}
export function CreateBuyerRegistryRequestToJSON(value?: CreateBuyerRegistryRequest | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'kind': value.kind,
		'eventDate': value.eventDate,
		'message': value.message,
		'shipAddressId': value.shipAddressId,
	};
}
