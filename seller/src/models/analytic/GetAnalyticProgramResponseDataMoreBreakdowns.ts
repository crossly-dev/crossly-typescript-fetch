export interface GetAnalyticProgramResponseDataMoreBreakdowns {
	title: string;
	columns: Array<{ [key: string]: any; }>;
	rows: Array<{ [key: string]: any; }>;
	/** Optional, one per row: the web page the row's first cell links to (Live: each show's recap). */
	rowLinks?: Array<string> | null;
}
export function GetAnalyticProgramResponseDataMoreBreakdownsFromJSON(json: any): GetAnalyticProgramResponseDataMoreBreakdowns {
	return GetAnalyticProgramResponseDataMoreBreakdownsFromJSONTyped(json, false);
}
export function GetAnalyticProgramResponseDataMoreBreakdownsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticProgramResponseDataMoreBreakdowns {
	if (json == null) return json;
	return {
		'title': json['title'],
		'columns': json['columns'],
		'rows': json['rows'],
		'rowLinks': json['rowLinks'] ?? undefined,
	};
}
export function GetAnalyticProgramResponseDataMoreBreakdownsToJSON(value?: GetAnalyticProgramResponseDataMoreBreakdowns | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'columns': value.columns,
		'rows': value.rows,
		'rowLinks': value.rowLinks,
	};
}
