export interface GetWorldGameByGameResponseDataCreator {
	/** "Crossly" for a house experience, else the seller's name or */
	name: string;
	/** Their shop on Crossly, when they have one. */
	href?: string | null;
	house: boolean;
}
export function GetWorldGameByGameResponseDataCreatorFromJSON(json: any): GetWorldGameByGameResponseDataCreator {
	return GetWorldGameByGameResponseDataCreatorFromJSONTyped(json, false);
}
export function GetWorldGameByGameResponseDataCreatorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameByGameResponseDataCreator {
	if (json == null) return json;
	return {
		'name': json['name'],
		'href': json['href'] ?? undefined,
		'house': json['house'],
	};
}
export function GetWorldGameByGameResponseDataCreatorToJSON(value?: GetWorldGameByGameResponseDataCreator | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'href': value.href,
		'house': value.house,
	};
}
