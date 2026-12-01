export interface CreateWorldExperienceLocalizationImportResponseDataIssues {
	line: number;
	column?: string | null;
	message: string;
	severity: CreateWorldExperienceLocalizationImportResponseDataIssuesSeverityEnum;
}
export enum CreateWorldExperienceLocalizationImportResponseDataIssuesSeverityEnum {
	Warning = 'warning',
	Error = 'error'
}
export function CreateWorldExperienceLocalizationImportResponseDataIssuesFromJSON(json: any): CreateWorldExperienceLocalizationImportResponseDataIssues {
	return CreateWorldExperienceLocalizationImportResponseDataIssuesFromJSONTyped(json, false);
}
export function CreateWorldExperienceLocalizationImportResponseDataIssuesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceLocalizationImportResponseDataIssues {
	if (json == null) return json;
	return {
		'line': json['line'],
		'column': json['column'] ?? undefined,
		'message': json['message'],
		'severity': json['severity'],
	};
}
export function CreateWorldExperienceLocalizationImportResponseDataIssuesToJSON(value?: CreateWorldExperienceLocalizationImportResponseDataIssues | null): any {
	if (value == null) return value;
	return {
		'line': value.line,
		'column': value.column,
		'message': value.message,
		'severity': value.severity,
	};
}
