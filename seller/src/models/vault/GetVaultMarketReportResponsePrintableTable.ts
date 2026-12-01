export interface GetVaultMarketReportResponsePrintableTable {
	columns: Array<string>;
	rows: Array<Array<string>>;
	/** Index of columns to right-align (amounts). */
	alignRight: Array<number>;
	/** Rows (by index) to set in bold — totals. */
	boldRows: Array<number>;
}
export function GetVaultMarketReportResponsePrintableTableFromJSON(json: any): GetVaultMarketReportResponsePrintableTable {
	return GetVaultMarketReportResponsePrintableTableFromJSONTyped(json, false);
}
export function GetVaultMarketReportResponsePrintableTableFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketReportResponsePrintableTable {
	if (json == null) return json;
	return {
		'columns': json['columns'],
		'rows': json['rows'],
		'alignRight': json['alignRight'],
		'boldRows': json['boldRows'],
	};
}
export function GetVaultMarketReportResponsePrintableTableToJSON(value?: GetVaultMarketReportResponsePrintableTable | null): any {
	if (value == null) return value;
	return {
		'columns': value.columns,
		'rows': value.rows,
		'alignRight': value.alignRight,
		'boldRows': value.boldRows,
	};
}
