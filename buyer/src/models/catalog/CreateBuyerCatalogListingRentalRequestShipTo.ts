export interface CreateBuyerCatalogListingRentalRequestShipTo {
	name: string;
	street1: string;
	city: string;
	state: string;
	zip: string;
	street2?: string | null;
	country?: string | null;
	phone?: string | null;
}
export function CreateBuyerCatalogListingRentalRequestShipToFromJSON(json: any): CreateBuyerCatalogListingRentalRequestShipTo {
	return CreateBuyerCatalogListingRentalRequestShipToFromJSONTyped(json, false);
}
export function CreateBuyerCatalogListingRentalRequestShipToFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingRentalRequestShipTo {
	if (json == null) return json;
	return {
		'name': json['name'],
		'street1': json['street1'],
		'city': json['city'],
		'state': json['state'],
		'zip': json['zip'],
		'street2': json['street2'] ?? undefined,
		'country': json['country'] ?? undefined,
		'phone': json['phone'] ?? undefined,
	};
}
export function CreateBuyerCatalogListingRentalRequestShipToToJSON(value?: CreateBuyerCatalogListingRentalRequestShipTo | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'street1': value.street1,
		'city': value.city,
		'state': value.state,
		'zip': value.zip,
		'street2': value.street2,
		'country': value.country,
		'phone': value.phone,
	};
}
