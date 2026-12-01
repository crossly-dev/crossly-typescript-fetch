import { GetWholesaleDropResponseDataReservations, GetWholesaleDropResponseDataReservationsFromJSON, GetWholesaleDropResponseDataReservationsToJSON } from './GetWholesaleDropResponseDataReservations.ts';
import { ListBrandDropListingsItem, ListBrandDropListingsItemFromJSON, ListBrandDropListingsItemToJSON } from '../brand/ListBrandDropListingsItem.ts';
import { ListWholesaleDropsItem, ListWholesaleDropsItemFromJSON, ListWholesaleDropsItemToJSON } from './ListWholesaleDropsItem.ts';
export interface GetWholesaleDropResponseData {
	drop: ListWholesaleDropsItem;
	listings: Array<ListBrandDropListingsItem>;
	reservations: Array<GetWholesaleDropResponseDataReservations>;
}
export function GetWholesaleDropResponseDataFromJSON(json: any): GetWholesaleDropResponseData {
	return GetWholesaleDropResponseDataFromJSONTyped(json, false);
}
export function GetWholesaleDropResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleDropResponseData {
	if (json == null) return json;
	return {
		'drop': ListWholesaleDropsItemFromJSON(json['drop']),
		'listings': ((json['listings'] as Array<any>).map(ListBrandDropListingsItemFromJSON)),
		'reservations': ((json['reservations'] as Array<any>).map(GetWholesaleDropResponseDataReservationsFromJSON)),
	};
}
export function GetWholesaleDropResponseDataToJSON(value?: GetWholesaleDropResponseData | null): any {
	if (value == null) return value;
	return {
		'drop': ListWholesaleDropsItemToJSON(value.drop),
		'listings': ((value.listings as Array<any>).map(ListBrandDropListingsItemToJSON)),
		'reservations': ((value.reservations as Array<any>).map(GetWholesaleDropResponseDataReservationsToJSON)),
	};
}
