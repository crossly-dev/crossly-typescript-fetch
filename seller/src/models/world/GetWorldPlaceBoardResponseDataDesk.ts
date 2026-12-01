export interface GetWorldPlaceBoardResponseDataDesk {
	atAuthentication: number;
	passedThisWeek: number;
	passRate30d?: number | null;
}
export function GetWorldPlaceBoardResponseDataDeskFromJSON(json: any): GetWorldPlaceBoardResponseDataDesk {
	return GetWorldPlaceBoardResponseDataDeskFromJSONTyped(json, false);
}
export function GetWorldPlaceBoardResponseDataDeskFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceBoardResponseDataDesk {
	if (json == null) return json;
	return {
		'atAuthentication': json['atAuthentication'],
		'passedThisWeek': json['passedThisWeek'],
		'passRate30d': json['passRate30d'] ?? undefined,
	};
}
export function GetWorldPlaceBoardResponseDataDeskToJSON(value?: GetWorldPlaceBoardResponseDataDesk | null): any {
	if (value == null) return value;
	return {
		'atAuthentication': value.atAuthentication,
		'passedThisWeek': value.passedThisWeek,
		'passRate30d': value.passRate30d,
	};
}
