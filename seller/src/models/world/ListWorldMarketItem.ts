import { exists } from '../../runtime.ts';
import { GetWorldMarketResponseDataPhoto, GetWorldMarketResponseDataPhotoFromJSON, GetWorldMarketResponseDataPhotoToJSON } from './GetWorldMarketResponseDataPhoto.ts';
import { GetWorldPropertyRentalResponseDataRender, GetWorldPropertyRentalResponseDataRenderFromJSON, GetWorldPropertyRentalResponseDataRenderToJSON } from './GetWorldPropertyRentalResponseDataRender.ts';
import { ListWorldMarketItemStreet, ListWorldMarketItemStreetFromJSON, ListWorldMarketItemStreetToJSON } from './ListWorldMarketItemStreet.ts';
import { ListWorldMarketItemTraffic, ListWorldMarketItemTrafficFromJSON, ListWorldMarketItemTrafficToJSON } from './ListWorldMarketItemTraffic.ts';
export interface ListWorldMarketItem {
	kind: ListWorldMarketItemKindEnum;
	/** The asset id: plot id or street id. */
	id: string;
	mode: ListWorldMarketItemModeEnum;
	title: string;
	street: ListWorldMarketItemStreet;
	/** 1-based plot number; null for a street. */
	number?: number | null;
	priceCents: number;
	/** 'once' for a sale, 'week' for rent. */
	per: ListWorldMarketItemPerEnum;
	seller: ListWorldMarketItemSellerEnum;
	size?: ListWorldMarketItemSizeEnum;
	plotCount?: number | null;
	frontageM?: number | null;
	traffic: ListWorldMarketItemTraffic;
	listedAt?: string | null;
	render: GetWorldPropertyRentalResponseDataRender;
	photo?: GetWorldMarketResponseDataPhoto | null;
}
export enum ListWorldMarketItemKindEnum {
	Plot = 'plot',
	Street = 'street'
}/**
*/
export enum ListWorldMarketItemModeEnum {
	Sale = 'sale',
	Rent = 'rent'
}/**
*/
export enum ListWorldMarketItemPerEnum {
	Week = 'week',
	Once = 'once'
}/**
*/
export enum ListWorldMarketItemSellerEnum {
	Crossly = 'crossly',
	Owner = 'owner'
}/**
*/
export enum ListWorldMarketItemSizeEnum {
	Small = 'small',
	Large = 'large',
	Medium = 'medium'
}
export function ListWorldMarketItemFromJSON(json: any): ListWorldMarketItem {
	return ListWorldMarketItemFromJSONTyped(json, false);
}
export function ListWorldMarketItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldMarketItem {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'id': json['id'],
		'mode': json['mode'],
		'title': json['title'],
		'street': ListWorldMarketItemStreetFromJSON(json['street']),
		'number': json['number'] ?? undefined,
		'priceCents': json['priceCents'],
		'per': json['per'],
		'seller': json['seller'],
		'size': json['size'] ?? undefined,
		'plotCount': json['plotCount'] ?? undefined,
		'frontageM': json['frontageM'] ?? undefined,
		'traffic': ListWorldMarketItemTrafficFromJSON(json['traffic']),
		'listedAt': json['listedAt'] ?? undefined,
		'render': GetWorldPropertyRentalResponseDataRenderFromJSON(json['render']),
		'photo': !exists(json, 'photo') ? undefined : GetWorldMarketResponseDataPhotoFromJSON(json['photo']),
	};
}
export function ListWorldMarketItemToJSON(value?: ListWorldMarketItem | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'id': value.id,
		'mode': value.mode,
		'title': value.title,
		'street': ListWorldMarketItemStreetToJSON(value.street),
		'number': value.number,
		'priceCents': value.priceCents,
		'per': value.per,
		'seller': value.seller,
		'size': value.size,
		'plotCount': value.plotCount,
		'frontageM': value.frontageM,
		'traffic': ListWorldMarketItemTrafficToJSON(value.traffic),
		'listedAt': value.listedAt,
		'render': GetWorldPropertyRentalResponseDataRenderToJSON(value.render),
		'photo': GetWorldMarketResponseDataPhotoToJSON(value.photo),
	};
}
