export interface GetGameLeaderboardResponseDataWeek {
	game: GetGameLeaderboardResponseDataWeekGameEnum;
	period: GetGameLeaderboardResponseDataWeekPeriodEnum;
	label: string;
	unit: string;
	rows: Array<{ [key: string]: any; }>;
}
export enum GetGameLeaderboardResponseDataWeekGameEnum {
	PriceGuess = 'price_guess',
	Hunt = 'hunt',
	SpeedTrade = 'speed_trade'
}/**
*/
export enum GetGameLeaderboardResponseDataWeekPeriodEnum {
	All = 'all',
	Week = 'week'
}
export function GetGameLeaderboardResponseDataWeekFromJSON(json: any): GetGameLeaderboardResponseDataWeek {
	return GetGameLeaderboardResponseDataWeekFromJSONTyped(json, false);
}
export function GetGameLeaderboardResponseDataWeekFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameLeaderboardResponseDataWeek {
	if (json == null) return json;
	return {
		'game': json['game'],
		'period': json['period'],
		'label': json['label'],
		'unit': json['unit'],
		'rows': json['rows'],
	};
}
export function GetGameLeaderboardResponseDataWeekToJSON(value?: GetGameLeaderboardResponseDataWeek | null): any {
	if (value == null) return value;
	return {
		'game': value.game,
		'period': value.period,
		'label': value.label,
		'unit': value.unit,
		'rows': value.rows,
	};
}
