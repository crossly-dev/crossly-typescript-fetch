import { CreateBuyerCheckoutRequestPickupPointAddress, CreateBuyerCheckoutRequestPickupPointAddressFromJSON, CreateBuyerCheckoutRequestPickupPointAddressToJSON } from './CreateBuyerCheckoutRequestPickupPointAddress.ts';
/** Hold the parcel at this carrier pickup point (GET /api/v1/buyer/pickup-points). Wins over shippingServiceId. */
export interface CreateBuyerCheckoutRequestPickupPoint {
	carrier: CreateBuyerCheckoutRequestPickupPointCarrierEnum;
	id: string;
	name: string;
	address: CreateBuyerCheckoutRequestPickupPointAddress;
	distanceMi?: number | null;
	hours?: string | null;
}
export enum CreateBuyerCheckoutRequestPickupPointCarrierEnum {
	Ups = 'ups',
	Fedex = 'fedex'
}
export function CreateBuyerCheckoutRequestPickupPointFromJSON(json: any): CreateBuyerCheckoutRequestPickupPoint {
	return CreateBuyerCheckoutRequestPickupPointFromJSONTyped(json, false);
}
export function CreateBuyerCheckoutRequestPickupPointFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCheckoutRequestPickupPoint {
	if (json == null) return json;
	return {
		'carrier': json['carrier'],
		'id': json['id'],
		'name': json['name'],
		'address': CreateBuyerCheckoutRequestPickupPointAddressFromJSON(json['address']),
		'distanceMi': json['distanceMi'] ?? undefined,
		'hours': json['hours'] ?? undefined,
	};
}
export function CreateBuyerCheckoutRequestPickupPointToJSON(value?: CreateBuyerCheckoutRequestPickupPoint | null): any {
	if (value == null) return value;
	return {
		'carrier': value.carrier,
		'id': value.id,
		'name': value.name,
		'address': CreateBuyerCheckoutRequestPickupPointAddressToJSON(value.address),
		'distanceMi': value.distanceMi,
		'hours': value.hours,
	};
}
