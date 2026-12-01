export interface SeriesIdWeightBps {
	seriesId: string;
	weightBps: number;
}
export function SeriesIdWeightBpsFromJSON(json: any): SeriesIdWeightBps {
	return SeriesIdWeightBpsFromJSONTyped(json, false);
}
export function SeriesIdWeightBpsFromJSONTyped(json: any, ignoreDiscriminator: boolean): SeriesIdWeightBps {
	if (json == null) return json;
	return {
		'seriesId': json['seriesId'],
		'weightBps': json['weightBps'],
	};
}
export function SeriesIdWeightBpsToJSON(value?: SeriesIdWeightBps | null): any {
	if (value == null) return value;
	return {
		'seriesId': value.seriesId,
		'weightBps': value.weightBps,
	};
}
