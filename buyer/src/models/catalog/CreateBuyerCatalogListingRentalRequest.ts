import { exists } from '../../runtime.ts';
import { CreateBuyerCatalogListingRentalRequestShipTo, CreateBuyerCatalogListingRentalRequestShipToFromJSON, CreateBuyerCatalogListingRentalRequestShipToToJSON } from './CreateBuyerCatalogListingRentalRequestShipTo.ts';
export interface CreateBuyerCatalogListingRentalRequest {
	startDate: string;
	days: number;
	shipTo?: CreateBuyerCatalogListingRentalRequestShipTo;
	addressId?: string;
	/** 1129: buy the deposit down with the seller's damage waiver. */
	damageWaiver?: boolean;
	fulfilment?: CreateBuyerCatalogListingRentalRequestFulfilmentEnum;
	/** A discount code (track D validates it against the `rentals` scope). */
	code?: string | null;
}
export enum CreateBuyerCatalogListingRentalRequestFulfilmentEnum {
	Ship = 'ship',
	Pickup = 'pickup'
}
export function CreateBuyerCatalogListingRentalRequestFromJSON(json: any): CreateBuyerCatalogListingRentalRequest {
	return CreateBuyerCatalogListingRentalRequestFromJSONTyped(json, false);
}
export function CreateBuyerCatalogListingRentalRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingRentalRequest {
	if (json == null) return json;
	return {
		'startDate': json['startDate'],
		'days': json['days'],
		'shipTo': !exists(json, 'shipTo') ? undefined : CreateBuyerCatalogListingRentalRequestShipToFromJSON(json['shipTo']),
		'addressId': json['addressId'] ?? undefined,
		'damageWaiver': json['damageWaiver'] ?? undefined,
		'fulfilment': json['fulfilment'] ?? undefined,
		'code': json['code'] ?? undefined,
	};
}
export function CreateBuyerCatalogListingRentalRequestToJSON(value?: CreateBuyerCatalogListingRentalRequest | null): any {
	if (value == null) return value;
	return {
		'startDate': value.startDate,
		'days': value.days,
		'shipTo': CreateBuyerCatalogListingRentalRequestShipToToJSON(value.shipTo),
		'addressId': value.addressId,
		'damageWaiver': value.damageWaiver,
		'fulfilment': value.fulfilment,
		'code': value.code,
	};
}
