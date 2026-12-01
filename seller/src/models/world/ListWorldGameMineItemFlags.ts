export interface ListWorldGameMineItemFlags {
	openReports: number;
	changesRequested: boolean;
	moderation: ListWorldGameMineItemFlagsModerationEnum;
}
export enum ListWorldGameMineItemFlagsModerationEnum {
	Ok = 'ok',
	Unlisted = 'unlisted',
	TakenDown = 'taken_down'
}
export function ListWorldGameMineItemFlagsFromJSON(json: any): ListWorldGameMineItemFlags {
	return ListWorldGameMineItemFlagsFromJSONTyped(json, false);
}
export function ListWorldGameMineItemFlagsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldGameMineItemFlags {
	if (json == null) return json;
	return {
		'openReports': json['openReports'],
		'changesRequested': json['changesRequested'],
		'moderation': json['moderation'],
	};
}
export function ListWorldGameMineItemFlagsToJSON(value?: ListWorldGameMineItemFlags | null): any {
	if (value == null) return value;
	return {
		'openReports': value.openReports,
		'changesRequested': value.changesRequested,
		'moderation': value.moderation,
	};
}
