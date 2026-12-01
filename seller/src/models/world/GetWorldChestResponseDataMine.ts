/** Signed in only. */
export interface GetWorldChestResponseDataMine {
	openedThis: boolean;
	opened: number;
}
export function GetWorldChestResponseDataMineFromJSON(json: any): GetWorldChestResponseDataMine {
	return GetWorldChestResponseDataMineFromJSONTyped(json, false);
}
export function GetWorldChestResponseDataMineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldChestResponseDataMine {
	if (json == null) return json;
	return {
		'openedThis': json['openedThis'],
		'opened': json['opened'],
	};
}
export function GetWorldChestResponseDataMineToJSON(value?: GetWorldChestResponseDataMine | null): any {
	if (value == null) return value;
	return {
		'openedThis': value.openedThis,
		'opened': value.opened,
	};
}
