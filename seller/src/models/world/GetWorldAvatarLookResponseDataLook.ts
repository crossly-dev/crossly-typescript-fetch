import { exists } from '../../runtime.ts';
import { GetWorldAvatarLookResponseDataLookLook, GetWorldAvatarLookResponseDataLookLookFromJSON, GetWorldAvatarLookResponseDataLookLookToJSON } from './GetWorldAvatarLookResponseDataLookLook.ts';
import { ListWorldOutfitsItemAppearance, ListWorldOutfitsItemAppearanceFromJSON, ListWorldOutfitsItemAppearanceToJSON } from './ListWorldOutfitsItemAppearance.ts';
export interface GetWorldAvatarLookResponseDataLook {
	look?: GetWorldAvatarLookResponseDataLookLook | null;
	appearance: ListWorldOutfitsItemAppearance;
}
export function GetWorldAvatarLookResponseDataLookFromJSON(json: any): GetWorldAvatarLookResponseDataLook {
	return GetWorldAvatarLookResponseDataLookFromJSONTyped(json, false);
}
export function GetWorldAvatarLookResponseDataLookFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarLookResponseDataLook {
	if (json == null) return json;
	return {
		'look': !exists(json, 'look') ? undefined : GetWorldAvatarLookResponseDataLookLookFromJSON(json['look']),
		'appearance': ListWorldOutfitsItemAppearanceFromJSON(json['appearance']),
	};
}
export function GetWorldAvatarLookResponseDataLookToJSON(value?: GetWorldAvatarLookResponseDataLook | null): any {
	if (value == null) return value;
	return {
		'look': GetWorldAvatarLookResponseDataLookLookToJSON(value.look),
		'appearance': ListWorldOutfitsItemAppearanceToJSON(value.appearance),
	};
}
