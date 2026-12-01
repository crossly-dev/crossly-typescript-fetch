import { exists } from '../../runtime.ts';
import { GetWorldWishResponseDataMine, GetWorldWishResponseDataMineFromJSON, GetWorldWishResponseDataMineToJSON } from './GetWorldWishResponseDataMine.ts';
export interface GetWorldWishResponseData {
	day: string;
	/** Wishes made today, everyone's. */
	today: number;
	mine?: GetWorldWishResponseDataMine | null;
}
export function GetWorldWishResponseDataFromJSON(json: any): GetWorldWishResponseData {
	return GetWorldWishResponseDataFromJSONTyped(json, false);
}
export function GetWorldWishResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWishResponseData {
	if (json == null) return json;
	return {
		'day': json['day'],
		'today': json['today'],
		'mine': !exists(json, 'mine') ? undefined : GetWorldWishResponseDataMineFromJSON(json['mine']),
	};
}
export function GetWorldWishResponseDataToJSON(value?: GetWorldWishResponseData | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'today': value.today,
		'mine': GetWorldWishResponseDataMineToJSON(value.mine),
	};
}
