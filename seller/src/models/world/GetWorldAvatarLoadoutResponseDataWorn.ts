import { exists } from '../../runtime.ts';
import { GetWorldAvatarLoadoutResponseDataWornCosmetic, GetWorldAvatarLoadoutResponseDataWornCosmeticFromJSON, GetWorldAvatarLoadoutResponseDataWornCosmeticToJSON } from './GetWorldAvatarLoadoutResponseDataWornCosmetic.ts';
import { GetWorldAvatarLoadoutResponseDataWornItem, GetWorldAvatarLoadoutResponseDataWornItemFromJSON, GetWorldAvatarLoadoutResponseDataWornItemToJSON } from './GetWorldAvatarLoadoutResponseDataWornItem.ts';
import { GetWorldAvatarLoadoutResponseDataWornMark, GetWorldAvatarLoadoutResponseDataWornMarkFromJSON, GetWorldAvatarLoadoutResponseDataWornMarkToJSON } from './GetWorldAvatarLoadoutResponseDataWornMark.ts';
export interface GetWorldAvatarLoadoutResponseDataWorn {
	slot: GetWorldAvatarLoadoutResponseDataWornSlotEnum;
	kind: GetWorldAvatarLoadoutResponseDataWornKindEnum;
	equippedAt: string;
	cosmetic?: GetWorldAvatarLoadoutResponseDataWornCosmetic | null;
	item?: GetWorldAvatarLoadoutResponseDataWornItem | null;
	mark?: GetWorldAvatarLoadoutResponseDataWornMark | null;
}
export enum GetWorldAvatarLoadoutResponseDataWornSlotEnum {
	Head = 'avatar_head',
	Body = 'avatar_body',
	Outer = 'avatar_outer',
	Legs = 'avatar_legs',
	Feet = 'avatar_feet',
	Back = 'avatar_back'
}/**
*/
export enum GetWorldAvatarLoadoutResponseDataWornKindEnum {
	Item = 'item',
	Cosmetic = 'cosmetic'
}
export function GetWorldAvatarLoadoutResponseDataWornFromJSON(json: any): GetWorldAvatarLoadoutResponseDataWorn {
	return GetWorldAvatarLoadoutResponseDataWornFromJSONTyped(json, false);
}
export function GetWorldAvatarLoadoutResponseDataWornFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarLoadoutResponseDataWorn {
	if (json == null) return json;
	return {
		'slot': json['slot'],
		'kind': json['kind'],
		'equippedAt': json['equippedAt'],
		'cosmetic': !exists(json, 'cosmetic') ? undefined : GetWorldAvatarLoadoutResponseDataWornCosmeticFromJSON(json['cosmetic']),
		'item': !exists(json, 'item') ? undefined : GetWorldAvatarLoadoutResponseDataWornItemFromJSON(json['item']),
		'mark': !exists(json, 'mark') ? undefined : GetWorldAvatarLoadoutResponseDataWornMarkFromJSON(json['mark']),
	};
}
export function GetWorldAvatarLoadoutResponseDataWornToJSON(value?: GetWorldAvatarLoadoutResponseDataWorn | null): any {
	if (value == null) return value;
	return {
		'slot': value.slot,
		'kind': value.kind,
		'equippedAt': value.equippedAt,
		'cosmetic': GetWorldAvatarLoadoutResponseDataWornCosmeticToJSON(value.cosmetic),
		'item': GetWorldAvatarLoadoutResponseDataWornItemToJSON(value.item),
		'mark': GetWorldAvatarLoadoutResponseDataWornMarkToJSON(value.mark),
	};
}
