import { exists } from '../../runtime.ts';
import { GetVaultMarketWorthResponseInstantExit, GetVaultMarketWorthResponseInstantExitFromJSON, GetVaultMarketWorthResponseInstantExitToJSON } from './GetVaultMarketWorthResponseInstantExit.ts';
import { GetVaultMarketWorthResponseMark, GetVaultMarketWorthResponseMarkFromJSON, GetVaultMarketWorthResponseMarkToJSON } from './GetVaultMarketWorthResponseMark.ts';
import { GetVaultMarketWorthResponseMine, GetVaultMarketWorthResponseMineFromJSON, GetVaultMarketWorthResponseMineToJSON } from './GetVaultMarketWorthResponseMine.ts';
export interface GetVaultMarketWorthResponse {
	bookKey: string;
	mark: GetVaultMarketWorthResponseMark;
	instantExit: GetVaultMarketWorthResponseInstantExit;
	mine?: GetVaultMarketWorthResponseMine | null;
	headline: string;
	lines: Array<string>;
}
export function GetVaultMarketWorthResponseFromJSON(json: any): GetVaultMarketWorthResponse {
	return GetVaultMarketWorthResponseFromJSONTyped(json, false);
}
export function GetVaultMarketWorthResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorthResponse {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'mark': GetVaultMarketWorthResponseMarkFromJSON(json['mark']),
		'instantExit': GetVaultMarketWorthResponseInstantExitFromJSON(json['instantExit']),
		'mine': !exists(json, 'mine') ? undefined : GetVaultMarketWorthResponseMineFromJSON(json['mine']),
		'headline': json['headline'],
		'lines': json['lines'],
	};
}
export function GetVaultMarketWorthResponseToJSON(value?: GetVaultMarketWorthResponse | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'mark': GetVaultMarketWorthResponseMarkToJSON(value.mark),
		'instantExit': GetVaultMarketWorthResponseInstantExitToJSON(value.instantExit),
		'mine': GetVaultMarketWorthResponseMineToJSON(value.mine),
		'headline': value.headline,
		'lines': value.lines,
	};
}
