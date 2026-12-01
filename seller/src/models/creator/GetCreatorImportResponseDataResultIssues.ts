export interface GetCreatorImportResponseDataResultIssues {
	file: string;
	/** 1-based (a CSV row counts its header; JSON lines from the position-tracking parse). */
	line?: number | null;
	column?: string | null;
	/** "items[3].colourways[0].colors.body" */
	path?: string | null;
	code: GetCreatorImportResponseDataResultIssuesCodeEnum;
	message: string;
	severity: GetCreatorImportResponseDataResultIssuesSeverityEnum;
}
export enum GetCreatorImportResponseDataResultIssuesCodeEnum {
	Format = 'format',
	Enum = 'enum',
	Plan = 'plan',
	Budget = 'budget',
	Required = 'required',
	Duplicate = 'duplicate',
	TooLarge = 'too_large',
	MissingFile = 'missing_file',
	Moderation = 'moderation'
}/**
*/
export enum GetCreatorImportResponseDataResultIssuesSeverityEnum {
	Warning = 'warning',
	Error = 'error'
}
export function GetCreatorImportResponseDataResultIssuesFromJSON(json: any): GetCreatorImportResponseDataResultIssues {
	return GetCreatorImportResponseDataResultIssuesFromJSONTyped(json, false);
}
export function GetCreatorImportResponseDataResultIssuesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorImportResponseDataResultIssues {
	if (json == null) return json;
	return {
		'file': json['file'],
		'line': json['line'] ?? undefined,
		'column': json['column'] ?? undefined,
		'path': json['path'] ?? undefined,
		'code': json['code'],
		'message': json['message'],
		'severity': json['severity'],
	};
}
export function GetCreatorImportResponseDataResultIssuesToJSON(value?: GetCreatorImportResponseDataResultIssues | null): any {
	if (value == null) return value;
	return {
		'file': value.file,
		'line': value.line,
		'column': value.column,
		'path': value.path,
		'code': value.code,
		'message': value.message,
		'severity': value.severity,
	};
}
