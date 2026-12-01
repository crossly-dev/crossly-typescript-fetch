import { GetVaultMarketOptionAnalyticResponseSmileByStrike, GetVaultMarketOptionAnalyticResponseSmileByStrikeFromJSON, GetVaultMarketOptionAnalyticResponseSmileByStrikeToJSON } from './GetVaultMarketOptionAnalyticResponseSmileByStrike.ts';
import { GetVaultMarketOptionAnalyticResponseSmileFitted, GetVaultMarketOptionAnalyticResponseSmileFittedFromJSON, GetVaultMarketOptionAnalyticResponseSmileFittedToJSON } from './GetVaultMarketOptionAnalyticResponseSmileFitted.ts';
import { GetVaultMarketOptionAnalyticResponseSmilePoints, GetVaultMarketOptionAnalyticResponseSmilePointsFromJSON, GetVaultMarketOptionAnalyticResponseSmilePointsToJSON } from './GetVaultMarketOptionAnalyticResponseSmilePoints.ts';
export interface GetVaultMarketOptionAnalyticResponseSmile {
	expiry: string;
	points: Array<GetVaultMarketOptionAnalyticResponseSmilePoints>;
	fitted: Array<GetVaultMarketOptionAnalyticResponseSmileFitted>;
	byStrike: Array<GetVaultMarketOptionAnalyticResponseSmileByStrike>;
}
export function GetVaultMarketOptionAnalyticResponseSmileFromJSON(json: any): GetVaultMarketOptionAnalyticResponseSmile {
	return GetVaultMarketOptionAnalyticResponseSmileFromJSONTyped(json, false);
}
export function GetVaultMarketOptionAnalyticResponseSmileFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseSmile {
	if (json == null) return json;
	return {
		'expiry': json['expiry'],
		'points': ((json['points'] as Array<any>).map(GetVaultMarketOptionAnalyticResponseSmilePointsFromJSON)),
		'fitted': ((json['fitted'] as Array<any>).map(GetVaultMarketOptionAnalyticResponseSmileFittedFromJSON)),
		'byStrike': ((json['byStrike'] as Array<any>).map(GetVaultMarketOptionAnalyticResponseSmileByStrikeFromJSON)),
	};
}
export function GetVaultMarketOptionAnalyticResponseSmileToJSON(value?: GetVaultMarketOptionAnalyticResponseSmile | null): any {
	if (value == null) return value;
	return {
		'expiry': value.expiry,
		'points': ((value.points as Array<any>).map(GetVaultMarketOptionAnalyticResponseSmilePointsToJSON)),
		'fitted': ((value.fitted as Array<any>).map(GetVaultMarketOptionAnalyticResponseSmileFittedToJSON)),
		'byStrike': ((value.byStrike as Array<any>).map(GetVaultMarketOptionAnalyticResponseSmileByStrikeToJSON)),
	};
}
