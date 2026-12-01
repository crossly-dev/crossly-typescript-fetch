import { exists } from '../../runtime.ts';
import { ColourPattern, ColourPatternFromJSON, ColourPatternToJSON } from '../common/ColourPattern.ts';
import { CreateStallBookResponseBookingBooth, CreateStallBookResponseBookingBoothFromJSON, CreateStallBookResponseBookingBoothToJSON } from '../stall/CreateStallBookResponseBookingBooth.ts';
import { GetWorldArcadeResponseDataCabinetsPiece, GetWorldArcadeResponseDataCabinetsPieceFromJSON, GetWorldArcadeResponseDataCabinetsPieceToJSON } from '../world/GetWorldArcadeResponseDataCabinetsPiece.ts';
import { ListStreetStallsItemFootprint, ListStreetStallsItemFootprintFromJSON, ListStreetStallsItemFootprintToJSON } from './ListStreetStallsItemFootprint.ts';
import { ListStreetStallsItemListings, ListStreetStallsItemListingsFromJSON, ListStreetStallsItemListingsToJSON } from './ListStreetStallsItemListings.ts';
import { ListStreetStallsItemSeller, ListStreetStallsItemSellerFromJSON, ListStreetStallsItemSellerToJSON } from './ListStreetStallsItemSeller.ts';
export interface ListStreetStallsItem {
	bookingId: string;
	spotIndex: number;
	kind: ListStreetStallsItemKindEnum;
	position: Array<number>;
	rotationY: number;
	footprint: ListStreetStallsItemFootprint;
	opensAt: string;
	closesAt: string;
	open: boolean;
	awning?: ColourPattern | null;
	booth?: CreateStallBookResponseBookingBooth | null;
	piece?: GetWorldArcadeResponseDataCabinetsPiece | null;
	sign?: string | null;
	attendant: boolean;
	seller: ListStreetStallsItemSeller;
	listings: Array<ListStreetStallsItemListings>;
	soldToday: number;
}
export enum ListStreetStallsItemKindEnum {
	Day = 'day',
	NightMarket = 'night_market',
	SwapMeet = 'swap_meet'
}
export function ListStreetStallsItemFromJSON(json: any): ListStreetStallsItem {
	return ListStreetStallsItemFromJSONTyped(json, false);
}
export function ListStreetStallsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStreetStallsItem {
	if (json == null) return json;
	return {
		'bookingId': json['bookingId'],
		'spotIndex': json['spotIndex'],
		'kind': json['kind'],
		'position': json['position'],
		'rotationY': json['rotationY'],
		'footprint': ListStreetStallsItemFootprintFromJSON(json['footprint']),
		'opensAt': json['opensAt'],
		'closesAt': json['closesAt'],
		'open': json['open'],
		'awning': !exists(json, 'awning') ? undefined : ColourPatternFromJSON(json['awning']),
		'booth': !exists(json, 'booth') ? undefined : CreateStallBookResponseBookingBoothFromJSON(json['booth']),
		'piece': !exists(json, 'piece') ? undefined : GetWorldArcadeResponseDataCabinetsPieceFromJSON(json['piece']),
		'sign': json['sign'] ?? undefined,
		'attendant': json['attendant'],
		'seller': ListStreetStallsItemSellerFromJSON(json['seller']),
		'listings': ((json['listings'] as Array<any>).map(ListStreetStallsItemListingsFromJSON)),
		'soldToday': json['soldToday'],
	};
}
export function ListStreetStallsItemToJSON(value?: ListStreetStallsItem | null): any {
	if (value == null) return value;
	return {
		'bookingId': value.bookingId,
		'spotIndex': value.spotIndex,
		'kind': value.kind,
		'position': value.position,
		'rotationY': value.rotationY,
		'footprint': ListStreetStallsItemFootprintToJSON(value.footprint),
		'opensAt': value.opensAt,
		'closesAt': value.closesAt,
		'open': value.open,
		'awning': ColourPatternToJSON(value.awning),
		'booth': CreateStallBookResponseBookingBoothToJSON(value.booth),
		'piece': GetWorldArcadeResponseDataCabinetsPieceToJSON(value.piece),
		'sign': value.sign,
		'attendant': value.attendant,
		'seller': ListStreetStallsItemSellerToJSON(value.seller),
		'listings': ((value.listings as Array<any>).map(ListStreetStallsItemListingsToJSON)),
		'soldToday': value.soldToday,
	};
}
