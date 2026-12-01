import { GetWorldAttendantResponseDataAttendantAppearanceColours, GetWorldAttendantResponseDataAttendantAppearanceColoursFromJSON, GetWorldAttendantResponseDataAttendantAppearanceColoursToJSON } from './GetWorldAttendantResponseDataAttendantAppearanceColours.ts';
export interface UpdateWorldAttendantRequestAppearance {
	avatarModel: UpdateWorldAttendantRequestAppearanceAvatarModelEnum;
	outfit: UpdateWorldAttendantRequestAppearanceOutfitEnum;
	colours: GetWorldAttendantResponseDataAttendantAppearanceColours;
}
export enum UpdateWorldAttendantRequestAppearanceAvatarModelEnum {
	Humanoid = 'humanoid',
	Robot = 'robot',
	Mannequin = 'mannequin',
	HumanoidTall = 'humanoid_tall',
	HumanoidShort = 'humanoid_short'
}/**
*/
export enum UpdateWorldAttendantRequestAppearanceOutfitEnum {
	ShopApron = 'shop_apron',
	Suit = 'suit',
	Streetwear = 'streetwear',
	Vintage = 'vintage',
	LabCoat = 'lab_coat',
	Uniform = 'uniform'
}
export function UpdateWorldAttendantRequestAppearanceFromJSON(json: any): UpdateWorldAttendantRequestAppearance {
	return UpdateWorldAttendantRequestAppearanceFromJSONTyped(json, false);
}
export function UpdateWorldAttendantRequestAppearanceFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAttendantRequestAppearance {
	if (json == null) return json;
	return {
		'avatarModel': json['avatarModel'],
		'outfit': json['outfit'],
		'colours': GetWorldAttendantResponseDataAttendantAppearanceColoursFromJSON(json['colours']),
	};
}
export function UpdateWorldAttendantRequestAppearanceToJSON(value?: UpdateWorldAttendantRequestAppearance | null): any {
	if (value == null) return value;
	return {
		'avatarModel': value.avatarModel,
		'outfit': value.outfit,
		'colours': GetWorldAttendantResponseDataAttendantAppearanceColoursToJSON(value.colours),
	};
}
