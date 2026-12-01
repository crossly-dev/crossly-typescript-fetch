import { exists } from '../../runtime.ts';
import { GetWorldFireflyResponseDataMine, GetWorldFireflyResponseDataMineFromJSON, GetWorldFireflyResponseDataMineToJSON } from './GetWorldFireflyResponseDataMine.ts';
export interface GetWorldFireflyResponseData {
	/** Today, UTC: 'YYYY-MM-DD'. */
	day: string;
	/** Fireflies everyone has caught today. */
	today: number;
	mine?: GetWorldFireflyResponseDataMine | null;
}
export function GetWorldFireflyResponseDataFromJSON(json: any): GetWorldFireflyResponseData {
	return GetWorldFireflyResponseDataFromJSONTyped(json, false);
}
export function GetWorldFireflyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldFireflyResponseData {
	if (json == null) return json;
	return {
		'day': json['day'],
		'today': json['today'],
		'mine': !exists(json, 'mine') ? undefined : GetWorldFireflyResponseDataMineFromJSON(json['mine']),
	};
}
export function GetWorldFireflyResponseDataToJSON(value?: GetWorldFireflyResponseData | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'today': value.today,
		'mine': GetWorldFireflyResponseDataMineToJSON(value.mine),
	};
}
