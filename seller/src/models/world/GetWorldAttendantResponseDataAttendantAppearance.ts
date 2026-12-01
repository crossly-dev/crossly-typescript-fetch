import { GetWorldAttendantResponseDataAttendantAppearanceColours, GetWorldAttendantResponseDataAttendantAppearanceColoursFromJSON, GetWorldAttendantResponseDataAttendantAppearanceColoursToJSON } from './GetWorldAttendantResponseDataAttendantAppearanceColours.ts';
export interface GetWorldAttendantResponseDataAttendantAppearance {
	avatarModel: string;
	outfit: string;
	colours: GetWorldAttendantResponseDataAttendantAppearanceColours;
}
export function GetWorldAttendantResponseDataAttendantAppearanceFromJSON(json: any): GetWorldAttendantResponseDataAttendantAppearance {
	return GetWorldAttendantResponseDataAttendantAppearanceFromJSONTyped(json, false);
}
export function GetWorldAttendantResponseDataAttendantAppearanceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseDataAttendantAppearance {
	if (json == null) return json;
	return {
		'avatarModel': json['avatarModel'],
		'outfit': json['outfit'],
		'colours': GetWorldAttendantResponseDataAttendantAppearanceColoursFromJSON(json['colours']),
	};
}
export function GetWorldAttendantResponseDataAttendantAppearanceToJSON(value?: GetWorldAttendantResponseDataAttendantAppearance | null): any {
	if (value == null) return value;
	return {
		'avatarModel': value.avatarModel,
		'outfit': value.outfit,
		'colours': GetWorldAttendantResponseDataAttendantAppearanceColoursToJSON(value.colours),
	};
}
