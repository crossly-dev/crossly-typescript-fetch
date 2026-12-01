export interface GetWorldPlazaResponseDataBoards {
	chart: GetWorldPlazaResponseDataBoardsChartEnum;
	label: string;
	lines: Array<{ [key: string]: any; }>;
}
export enum GetWorldPlazaResponseDataBoardsChartEnum {
	Friends = 'friends',
	TopPlaying = 'top-playing',
	Trending = 'trending',
	NewRising = 'new-rising',
	TopRated = 'top-rated',
	MostFavorited = 'most-favorited'
}
export function GetWorldPlazaResponseDataBoardsFromJSON(json: any): GetWorldPlazaResponseDataBoards {
	return GetWorldPlazaResponseDataBoardsFromJSONTyped(json, false);
}
export function GetWorldPlazaResponseDataBoardsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlazaResponseDataBoards {
	if (json == null) return json;
	return {
		'chart': json['chart'],
		'label': json['label'],
		'lines': json['lines'],
	};
}
export function GetWorldPlazaResponseDataBoardsToJSON(value?: GetWorldPlazaResponseDataBoards | null): any {
	if (value == null) return value;
	return {
		'chart': value.chart,
		'label': value.label,
		'lines': value.lines,
	};
}
