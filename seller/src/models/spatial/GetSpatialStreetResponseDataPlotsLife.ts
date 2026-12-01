/** An open shop's tally and window (street-life/read.ts); absent until attached. */
export interface GetSpatialStreetResponseDataPlotsLife {
	soldToday: number;
	window: Array<{ [key: string]: any; }>;
}
export function GetSpatialStreetResponseDataPlotsLifeFromJSON(json: any): GetSpatialStreetResponseDataPlotsLife {
	return GetSpatialStreetResponseDataPlotsLifeFromJSONTyped(json, false);
}
export function GetSpatialStreetResponseDataPlotsLifeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetResponseDataPlotsLife {
	if (json == null) return json;
	return {
		'soldToday': json['soldToday'],
		'window': json['window'],
	};
}
export function GetSpatialStreetResponseDataPlotsLifeToJSON(value?: GetSpatialStreetResponseDataPlotsLife | null): any {
	if (value == null) return value;
	return {
		'soldToday': value.soldToday,
		'window': value.window,
	};
}
