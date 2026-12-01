import { GetVaultMarketPredictionBoardResponseRows, GetVaultMarketPredictionBoardResponseRowsFromJSON, GetVaultMarketPredictionBoardResponseRowsToJSON } from './GetVaultMarketPredictionBoardResponseRows.ts';
export interface GetVaultMarketPredictionBoardResponse {
	asOf: string;
	rows: Array<GetVaultMarketPredictionBoardResponseRows>;
	note: string;
}
export function GetVaultMarketPredictionBoardResponseFromJSON(json: any): GetVaultMarketPredictionBoardResponse {
	return GetVaultMarketPredictionBoardResponseFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionBoardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionBoardResponse {
	if (json == null) return json;
	return {
		'asOf': json['asOf'],
		'rows': ((json['rows'] as Array<any>).map(GetVaultMarketPredictionBoardResponseRowsFromJSON)),
		'note': json['note'],
	};
}
export function GetVaultMarketPredictionBoardResponseToJSON(value?: GetVaultMarketPredictionBoardResponse | null): any {
	if (value == null) return value;
	return {
		'asOf': value.asOf,
		'rows': ((value.rows as Array<any>).map(GetVaultMarketPredictionBoardResponseRowsToJSON)),
		'note': value.note,
	};
}
