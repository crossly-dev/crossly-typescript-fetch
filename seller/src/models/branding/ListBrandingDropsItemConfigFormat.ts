import { exists } from '../../runtime.ts';
import { ListBrandingDropsItemConfigFormatAuction, ListBrandingDropsItemConfigFormatAuctionFromJSON, ListBrandingDropsItemConfigFormatAuctionToJSON } from './ListBrandingDropsItemConfigFormatAuction.ts';
import { ListBrandingDropsItemConfigFormatDutch, ListBrandingDropsItemConfigFormatDutchFromJSON, ListBrandingDropsItemConfigFormatDutchToJSON } from './ListBrandingDropsItemConfigFormatDutch.ts';
import { ListBrandingDropsItemConfigFormatPreorder, ListBrandingDropsItemConfigFormatPreorderFromJSON, ListBrandingDropsItemConfigFormatPreorderToJSON } from './ListBrandingDropsItemConfigFormatPreorder.ts';
import { ListBrandingDropsItemConfigFormatRaffle, ListBrandingDropsItemConfigFormatRaffleFromJSON, ListBrandingDropsItemConfigFormatRaffleToJSON } from './ListBrandingDropsItemConfigFormatRaffle.ts';
export interface ListBrandingDropsItemConfigFormat {
	kind: ListBrandingDropsItemConfigFormatKindEnum;
	raffle?: ListBrandingDropsItemConfigFormatRaffle | null;
	auction?: ListBrandingDropsItemConfigFormatAuction | null;
	dutch?: ListBrandingDropsItemConfigFormatDutch | null;
	waves?: Array<{ [key: string]: any; }> | null;
	preorder?: ListBrandingDropsItemConfigFormatPreorder | null;
	/** limited_stock / first_come: the units on offer (≤ the listings' stock, checked server-side). */
	units?: number | null;
}
export enum ListBrandingDropsItemConfigFormatKindEnum {
	Timed = 'timed',
	Auction = 'auction',
	Waitlist = 'waitlist',
	LimitedStock = 'limited_stock',
	LimitedTime = 'limited_time',
	FirstCome = 'first_come',
	Raffle = 'raffle',
	Preorder = 'preorder',
	Dutch = 'dutch',
	Waves = 'waves'
}
export function ListBrandingDropsItemConfigFormatFromJSON(json: any): ListBrandingDropsItemConfigFormat {
	return ListBrandingDropsItemConfigFormatFromJSONTyped(json, false);
}
export function ListBrandingDropsItemConfigFormatFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigFormat {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'raffle': !exists(json, 'raffle') ? undefined : ListBrandingDropsItemConfigFormatRaffleFromJSON(json['raffle']),
		'auction': !exists(json, 'auction') ? undefined : ListBrandingDropsItemConfigFormatAuctionFromJSON(json['auction']),
		'dutch': !exists(json, 'dutch') ? undefined : ListBrandingDropsItemConfigFormatDutchFromJSON(json['dutch']),
		'waves': json['waves'] ?? undefined,
		'preorder': !exists(json, 'preorder') ? undefined : ListBrandingDropsItemConfigFormatPreorderFromJSON(json['preorder']),
		'units': json['units'] ?? undefined,
	};
}
export function ListBrandingDropsItemConfigFormatToJSON(value?: ListBrandingDropsItemConfigFormat | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'raffle': ListBrandingDropsItemConfigFormatRaffleToJSON(value.raffle),
		'auction': ListBrandingDropsItemConfigFormatAuctionToJSON(value.auction),
		'dutch': ListBrandingDropsItemConfigFormatDutchToJSON(value.dutch),
		'waves': value.waves,
		'preorder': ListBrandingDropsItemConfigFormatPreorderToJSON(value.preorder),
		'units': value.units,
	};
}
