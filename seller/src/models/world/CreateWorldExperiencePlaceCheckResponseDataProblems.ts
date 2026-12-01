export interface CreateWorldExperiencePlaceCheckResponseDataProblems {
	id: string;
	severity: CreateWorldExperiencePlaceCheckResponseDataProblemsSeverityEnum;
	source: CreateWorldExperiencePlaceCheckResponseDataProblemsSourceEnum;
	message: string;
	fix?: string | null;
	/** Dotted instance path the problem is about ("ServerScripts.Main"). */
	path?: string | null;
	rule?: string | null;
	line?: number | null;
	column?: number | null;
}
export enum CreateWorldExperiencePlaceCheckResponseDataProblemsSeverityEnum {
	Warning = 'warning',
	Error = 'error'
}/**
*/
export enum CreateWorldExperiencePlaceCheckResponseDataProblemsSourceEnum {
	Settings = 'settings',
	Budget = 'budget',
	Place = 'place',
	Script = 'script',
	Commerce = 'commerce',
	Ui = 'ui'
}
export function CreateWorldExperiencePlaceCheckResponseDataProblemsFromJSON(json: any): CreateWorldExperiencePlaceCheckResponseDataProblems {
	return CreateWorldExperiencePlaceCheckResponseDataProblemsFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceCheckResponseDataProblemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCheckResponseDataProblems {
	if (json == null) return json;
	return {
		'id': json['id'],
		'severity': json['severity'],
		'source': json['source'],
		'message': json['message'],
		'fix': json['fix'] ?? undefined,
		'path': json['path'] ?? undefined,
		'rule': json['rule'] ?? undefined,
		'line': json['line'] ?? undefined,
		'column': json['column'] ?? undefined,
	};
}
export function CreateWorldExperiencePlaceCheckResponseDataProblemsToJSON(value?: CreateWorldExperiencePlaceCheckResponseDataProblems | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'severity': value.severity,
		'source': value.source,
		'message': value.message,
		'fix': value.fix,
		'path': value.path,
		'rule': value.rule,
		'line': value.line,
		'column': value.column,
	};
}
