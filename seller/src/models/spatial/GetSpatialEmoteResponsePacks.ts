import { exists } from '../../runtime.ts';
import { GetSpatialEmoteResponsePacksQuest, GetSpatialEmoteResponsePacksQuestFromJSON, GetSpatialEmoteResponsePacksQuestToJSON } from './GetSpatialEmoteResponsePacksQuest.ts';
export interface GetSpatialEmoteResponsePacks {
	key: string;
	label: string;
	unlocked: boolean;
	quest?: GetSpatialEmoteResponsePacksQuest | null;
	emotes: Array<{ [key: string]: any; }>;
}
export function GetSpatialEmoteResponsePacksFromJSON(json: any): GetSpatialEmoteResponsePacks {
	return GetSpatialEmoteResponsePacksFromJSONTyped(json, false);
}
export function GetSpatialEmoteResponsePacksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialEmoteResponsePacks {
	if (json == null) return json;
	return {
		'key': json['key'],
		'label': json['label'],
		'unlocked': json['unlocked'],
		'quest': !exists(json, 'quest') ? undefined : GetSpatialEmoteResponsePacksQuestFromJSON(json['quest']),
		'emotes': json['emotes'],
	};
}
export function GetSpatialEmoteResponsePacksToJSON(value?: GetSpatialEmoteResponsePacks | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
		'unlocked': value.unlocked,
		'quest': GetSpatialEmoteResponsePacksQuestToJSON(value.quest),
		'emotes': value.emotes,
	};
}
