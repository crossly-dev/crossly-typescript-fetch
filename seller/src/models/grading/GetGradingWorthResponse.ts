import { GetGradingWorthResponseWorth, GetGradingWorthResponseWorthFromJSON, GetGradingWorthResponseWorthToJSON } from './GetGradingWorthResponseWorth.ts';
export interface GetGradingWorthResponse {
	worth: GetGradingWorthResponseWorth;
}
export function GetGradingWorthResponseFromJSON(json: any): GetGradingWorthResponse {
	return GetGradingWorthResponseFromJSONTyped(json, false);
}
export function GetGradingWorthResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGradingWorthResponse {
	if (json == null) return json;
	return {
		'worth': GetGradingWorthResponseWorthFromJSON(json['worth']),
	};
}
export function GetGradingWorthResponseToJSON(value?: GetGradingWorthResponse | null): any {
	if (value == null) return value;
	return {
		'worth': GetGradingWorthResponseWorthToJSON(value.worth),
	};
}
