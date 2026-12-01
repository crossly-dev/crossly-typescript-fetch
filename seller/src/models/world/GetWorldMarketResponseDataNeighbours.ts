export interface GetWorldMarketResponseDataNeighbours {
	number: number;
	label: string;
	/** The shop standing there, by name; null = vacant. */
	shop?: string | null;
}
export function GetWorldMarketResponseDataNeighboursFromJSON(json: any): GetWorldMarketResponseDataNeighbours {
	return GetWorldMarketResponseDataNeighboursFromJSONTyped(json, false);
}
export function GetWorldMarketResponseDataNeighboursFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldMarketResponseDataNeighbours {
	if (json == null) return json;
	return {
		'number': json['number'],
		'label': json['label'],
		'shop': json['shop'] ?? undefined,
	};
}
export function GetWorldMarketResponseDataNeighboursToJSON(value?: GetWorldMarketResponseDataNeighbours | null): any {
	if (value == null) return value;
	return {
		'number': value.number,
		'label': value.label,
		'shop': value.shop,
	};
}
