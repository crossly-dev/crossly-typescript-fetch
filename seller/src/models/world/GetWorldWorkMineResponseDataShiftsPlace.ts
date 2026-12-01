export interface GetWorldWorkMineResponseDataShiftsPlace {
	slug: string;
	name: string;
	kind: string;
}
export function GetWorldWorkMineResponseDataShiftsPlaceFromJSON(json: any): GetWorldWorkMineResponseDataShiftsPlace {
	return GetWorldWorkMineResponseDataShiftsPlaceFromJSONTyped(json, false);
}
export function GetWorldWorkMineResponseDataShiftsPlaceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWorkMineResponseDataShiftsPlace {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'name': json['name'],
		'kind': json['kind'],
	};
}
export function GetWorldWorkMineResponseDataShiftsPlaceToJSON(value?: GetWorldWorkMineResponseDataShiftsPlace | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'name': value.name,
		'kind': value.kind,
	};
}
