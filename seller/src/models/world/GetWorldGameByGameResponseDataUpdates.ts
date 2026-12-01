export interface GetWorldGameByGameResponseDataUpdates {
	number: number;
	notes: string;
	at: string;
}
export function GetWorldGameByGameResponseDataUpdatesFromJSON(json: any): GetWorldGameByGameResponseDataUpdates {
	return GetWorldGameByGameResponseDataUpdatesFromJSONTyped(json, false);
}
export function GetWorldGameByGameResponseDataUpdatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameByGameResponseDataUpdates {
	if (json == null) return json;
	return {
		'number': json['number'],
		'notes': json['notes'],
		'at': json['at'],
	};
}
export function GetWorldGameByGameResponseDataUpdatesToJSON(value?: GetWorldGameByGameResponseDataUpdates | null): any {
	if (value == null) return value;
	return {
		'number': value.number,
		'notes': value.notes,
		'at': value.at,
	};
}
