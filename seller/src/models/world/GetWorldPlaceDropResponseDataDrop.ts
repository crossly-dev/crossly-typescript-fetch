export interface GetWorldPlaceDropResponseDataDrop {
	name: string;
	coverImageUrl?: string | null;
	dropAt: string;
	live: boolean;
}
export function GetWorldPlaceDropResponseDataDropFromJSON(json: any): GetWorldPlaceDropResponseDataDrop {
	return GetWorldPlaceDropResponseDataDropFromJSONTyped(json, false);
}
export function GetWorldPlaceDropResponseDataDropFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceDropResponseDataDrop {
	if (json == null) return json;
	return {
		'name': json['name'],
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'dropAt': json['dropAt'],
		'live': json['live'],
	};
}
export function GetWorldPlaceDropResponseDataDropToJSON(value?: GetWorldPlaceDropResponseDataDrop | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'coverImageUrl': value.coverImageUrl,
		'dropAt': value.dropAt,
		'live': value.live,
	};
}
