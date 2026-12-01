import { GetVaultMarketPredictionForecasterByIdResponseAllTime, GetVaultMarketPredictionForecasterByIdResponseAllTimeFromJSON, GetVaultMarketPredictionForecasterByIdResponseAllTimeToJSON } from './GetVaultMarketPredictionForecasterByIdResponseAllTime.ts';
import { GetVaultMarketPredictionForecasterByIdResponseOpen, GetVaultMarketPredictionForecasterByIdResponseOpenFromJSON, GetVaultMarketPredictionForecasterByIdResponseOpenToJSON } from './GetVaultMarketPredictionForecasterByIdResponseOpen.ts';
import { GetVaultMarketPredictionForecasterByIdResponseRecent, GetVaultMarketPredictionForecasterByIdResponseRecentFromJSON, GetVaultMarketPredictionForecasterByIdResponseRecentToJSON } from './GetVaultMarketPredictionForecasterByIdResponseRecent.ts';
export interface GetVaultMarketPredictionForecasterByIdResponse {
	forecasterId: string;
	displayName: string;
	publicSince: string;
	followers: number;
	following: boolean;
	you: boolean;
	allTime: GetVaultMarketPredictionForecasterByIdResponseAllTime;
	thisMonth: GetVaultMarketPredictionForecasterByIdResponseAllTime;
	open: Array<GetVaultMarketPredictionForecasterByIdResponseOpen>;
	recent: Array<GetVaultMarketPredictionForecasterByIdResponseRecent>;
	copyWatch: string;
}
export function GetVaultMarketPredictionForecasterByIdResponseFromJSON(json: any): GetVaultMarketPredictionForecasterByIdResponse {
	return GetVaultMarketPredictionForecasterByIdResponseFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionForecasterByIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionForecasterByIdResponse {
	if (json == null) return json;
	return {
		'forecasterId': json['forecasterId'],
		'displayName': json['displayName'],
		'publicSince': json['publicSince'],
		'followers': json['followers'],
		'following': json['following'],
		'you': json['you'],
		'allTime': GetVaultMarketPredictionForecasterByIdResponseAllTimeFromJSON(json['allTime']),
		'thisMonth': GetVaultMarketPredictionForecasterByIdResponseAllTimeFromJSON(json['thisMonth']),
		'open': ((json['open'] as Array<any>).map(GetVaultMarketPredictionForecasterByIdResponseOpenFromJSON)),
		'recent': ((json['recent'] as Array<any>).map(GetVaultMarketPredictionForecasterByIdResponseRecentFromJSON)),
		'copyWatch': json['copyWatch'],
	};
}
export function GetVaultMarketPredictionForecasterByIdResponseToJSON(value?: GetVaultMarketPredictionForecasterByIdResponse | null): any {
	if (value == null) return value;
	return {
		'forecasterId': value.forecasterId,
		'displayName': value.displayName,
		'publicSince': value.publicSince,
		'followers': value.followers,
		'following': value.following,
		'you': value.you,
		'allTime': GetVaultMarketPredictionForecasterByIdResponseAllTimeToJSON(value.allTime),
		'thisMonth': GetVaultMarketPredictionForecasterByIdResponseAllTimeToJSON(value.thisMonth),
		'open': ((value.open as Array<any>).map(GetVaultMarketPredictionForecasterByIdResponseOpenToJSON)),
		'recent': ((value.recent as Array<any>).map(GetVaultMarketPredictionForecasterByIdResponseRecentToJSON)),
		'copyWatch': value.copyWatch,
	};
}
