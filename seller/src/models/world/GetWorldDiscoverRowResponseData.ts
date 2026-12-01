import { GetWorldDiscoverRowResponseDataRows, GetWorldDiscoverRowResponseDataRowsFromJSON, GetWorldDiscoverRowResponseDataRowsToJSON } from './GetWorldDiscoverRowResponseDataRows.ts';
export interface GetWorldDiscoverRowResponseData {
	weights: string;
	generatedAt: string;
	rows: Array<GetWorldDiscoverRowResponseDataRows>;
}
export function GetWorldDiscoverRowResponseDataFromJSON(json: any): GetWorldDiscoverRowResponseData {
	return GetWorldDiscoverRowResponseDataFromJSONTyped(json, false);
}
export function GetWorldDiscoverRowResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldDiscoverRowResponseData {
	if (json == null) return json;
	return {
		'weights': json['weights'],
		'generatedAt': json['generatedAt'],
		'rows': ((json['rows'] as Array<any>).map(GetWorldDiscoverRowResponseDataRowsFromJSON)),
	};
}
export function GetWorldDiscoverRowResponseDataToJSON(value?: GetWorldDiscoverRowResponseData | null): any {
	if (value == null) return value;
	return {
		'weights': value.weights,
		'generatedAt': value.generatedAt,
		'rows': ((value.rows as Array<any>).map(GetWorldDiscoverRowResponseDataRowsToJSON)),
	};
}
