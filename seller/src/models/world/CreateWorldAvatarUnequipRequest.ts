export interface CreateWorldAvatarUnequipRequest {
	slot: CreateWorldAvatarUnequipRequestSlotEnum;
}
export enum CreateWorldAvatarUnequipRequestSlotEnum {
	Head = 'avatar_head',
	Body = 'avatar_body',
	Outer = 'avatar_outer',
	Legs = 'avatar_legs',
	Feet = 'avatar_feet',
	Back = 'avatar_back'
}
export function CreateWorldAvatarUnequipRequestFromJSON(json: any): CreateWorldAvatarUnequipRequest {
	return CreateWorldAvatarUnequipRequestFromJSONTyped(json, false);
}
export function CreateWorldAvatarUnequipRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAvatarUnequipRequest {
	if (json == null) return json;
	return {
		'slot': json['slot'],
	};
}
export function CreateWorldAvatarUnequipRequestToJSON(value?: CreateWorldAvatarUnequipRequest | null): any {
	if (value == null) return value;
	return {
		'slot': value.slot,
	};
}
