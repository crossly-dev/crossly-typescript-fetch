import { exists } from '../../runtime.ts';
import { CreateOrderPickupRequestAddress, CreateOrderPickupRequestAddressFromJSON, CreateOrderPickupRequestAddressToJSON } from './CreateOrderPickupRequestAddress.ts';
export interface CreateOrderPickupRequest {
	orderIds: Array<string>;
	date: string;
	minTime: string;
	maxTime: string;
	address?: CreateOrderPickupRequestAddress;
	instructions?: string;
}
export function CreateOrderPickupRequestFromJSON(json: any): CreateOrderPickupRequest {
	return CreateOrderPickupRequestFromJSONTyped(json, false);
}
export function CreateOrderPickupRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPickupRequest {
	if (json == null) return json;
	return {
		'orderIds': json['orderIds'],
		'date': json['date'],
		'minTime': json['minTime'],
		'maxTime': json['maxTime'],
		'address': !exists(json, 'address') ? undefined : CreateOrderPickupRequestAddressFromJSON(json['address']),
		'instructions': json['instructions'] ?? undefined,
	};
}
export function CreateOrderPickupRequestToJSON(value?: CreateOrderPickupRequest | null): any {
	if (value == null) return value;
	return {
		'orderIds': value.orderIds,
		'date': value.date,
		'minTime': value.minTime,
		'maxTime': value.maxTime,
		'address': CreateOrderPickupRequestAddressToJSON(value.address),
		'instructions': value.instructions,
	};
}
