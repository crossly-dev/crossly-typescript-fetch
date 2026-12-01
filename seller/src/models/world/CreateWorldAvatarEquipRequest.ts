export interface CreateWorldAvatarEquipRequest {
	cosmeticId?: string;
	receiptId?: string;
	inventoryItemId?: string;
	slot?: CreateWorldAvatarEquipRequestSlotEnum;
}
export enum CreateWorldAvatarEquipRequestSlotEnum {
	Head = 'avatar_head',
	Body = 'avatar_body',
	Outer = 'avatar_outer',
	Legs = 'avatar_legs',
	Feet = 'avatar_feet',
	Back = 'avatar_back'
}
export function CreateWorldAvatarEquipRequestFromJSON(json: any): CreateWorldAvatarEquipRequest {
	return CreateWorldAvatarEquipRequestFromJSONTyped(json, false);
}
export function CreateWorldAvatarEquipRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAvatarEquipRequest {
	if (json == null) return json;
	return {
		'cosmeticId': json['cosmeticId'] ?? undefined,
		'receiptId': json['receiptId'] ?? undefined,
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'slot': json['slot'] ?? undefined,
	};
}
export function CreateWorldAvatarEquipRequestToJSON(value?: CreateWorldAvatarEquipRequest | null): any {
	if (value == null) return value;
	return {
		'cosmeticId': value.cosmeticId,
		'receiptId': value.receiptId,
		'inventoryItemId': value.inventoryItemId,
		'slot': value.slot,
	};
}
