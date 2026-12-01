export interface CreateWorldAvatarEquipResponseDataLoadoutWorn {
	slot: CreateWorldAvatarEquipResponseDataLoadoutWornSlotEnum;
	kind: CreateWorldAvatarEquipResponseDataLoadoutWornKindEnum;
	equippedAt: string;
	cosmetic?: { [key: string]: any; } | null;
	item?: { [key: string]: any; } | null;
	/**
	 * NULL for a cosmetic. See the module docblock — "not a purchase
	 * claim" and "an unproven purchase claim" are different answers.
	 */
	mark?: { [key: string]: any; } | null;
}
export enum CreateWorldAvatarEquipResponseDataLoadoutWornSlotEnum {
	Head = 'avatar_head',
	Body = 'avatar_body',
	Outer = 'avatar_outer',
	Legs = 'avatar_legs',
	Feet = 'avatar_feet',
	Back = 'avatar_back'
}/**
*/
export enum CreateWorldAvatarEquipResponseDataLoadoutWornKindEnum {
	Item = 'item',
	Cosmetic = 'cosmetic'
}
export function CreateWorldAvatarEquipResponseDataLoadoutWornFromJSON(json: any): CreateWorldAvatarEquipResponseDataLoadoutWorn {
	return CreateWorldAvatarEquipResponseDataLoadoutWornFromJSONTyped(json, false);
}
export function CreateWorldAvatarEquipResponseDataLoadoutWornFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAvatarEquipResponseDataLoadoutWorn {
	if (json == null) return json;
	return {
		'slot': json['slot'],
		'kind': json['kind'],
		'equippedAt': json['equippedAt'],
		'cosmetic': json['cosmetic'] ?? undefined,
		'item': json['item'] ?? undefined,
		'mark': json['mark'] ?? undefined,
	};
}
export function CreateWorldAvatarEquipResponseDataLoadoutWornToJSON(value?: CreateWorldAvatarEquipResponseDataLoadoutWorn | null): any {
	if (value == null) return value;
	return {
		'slot': value.slot,
		'kind': value.kind,
		'equippedAt': value.equippedAt,
		'cosmetic': value.cosmetic,
		'item': value.item,
		'mark': value.mark,
	};
}
