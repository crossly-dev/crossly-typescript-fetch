import { GetTcgMatchResponseDataMine, GetTcgMatchResponseDataMineFromJSON, GetTcgMatchResponseDataMineToJSON } from './GetTcgMatchResponseDataMine.ts';
import { GetTcgMatchResponseDataOpen, GetTcgMatchResponseDataOpenFromJSON, GetTcgMatchResponseDataOpenToJSON } from './GetTcgMatchResponseDataOpen.ts';
export interface GetTcgMatchResponseData {
	mine: Array<GetTcgMatchResponseDataMine>;
	open: Array<GetTcgMatchResponseDataOpen>;
}
export function GetTcgMatchResponseDataFromJSON(json: any): GetTcgMatchResponseData {
	return GetTcgMatchResponseDataFromJSONTyped(json, false);
}
export function GetTcgMatchResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgMatchResponseData {
	if (json == null) return json;
	return {
		'mine': ((json['mine'] as Array<any>).map(GetTcgMatchResponseDataMineFromJSON)),
		'open': ((json['open'] as Array<any>).map(GetTcgMatchResponseDataOpenFromJSON)),
	};
}
export function GetTcgMatchResponseDataToJSON(value?: GetTcgMatchResponseData | null): any {
	if (value == null) return value;
	return {
		'mine': ((value.mine as Array<any>).map(GetTcgMatchResponseDataMineToJSON)),
		'open': ((value.open as Array<any>).map(GetTcgMatchResponseDataOpenToJSON)),
	};
}
