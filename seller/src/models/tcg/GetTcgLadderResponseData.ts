import { GetTcgLadderResponseDataRows, GetTcgLadderResponseDataRowsFromJSON, GetTcgLadderResponseDataRowsToJSON } from './GetTcgLadderResponseDataRows.ts';
export interface GetTcgLadderResponseData {
	season: string;
	rows: Array<GetTcgLadderResponseDataRows>;
}
export function GetTcgLadderResponseDataFromJSON(json: any): GetTcgLadderResponseData {
	return GetTcgLadderResponseDataFromJSONTyped(json, false);
}
export function GetTcgLadderResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgLadderResponseData {
	if (json == null) return json;
	return {
		'season': json['season'],
		'rows': ((json['rows'] as Array<any>).map(GetTcgLadderResponseDataRowsFromJSON)),
	};
}
export function GetTcgLadderResponseDataToJSON(value?: GetTcgLadderResponseData | null): any {
	if (value == null) return value;
	return {
		'season': value.season,
		'rows': ((value.rows as Array<any>).map(GetTcgLadderResponseDataRowsToJSON)),
	};
}
