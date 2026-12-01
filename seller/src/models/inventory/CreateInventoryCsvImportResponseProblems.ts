export interface CreateInventoryCsvImportResponseProblems {
	/**
	 * 1-based, and counting the header — so it matches what the seller sees
	 * in their spreadsheet. Off-by-one here makes every error unfindable.
	 */
	line: number;
	message: string;
}
export function CreateInventoryCsvImportResponseProblemsFromJSON(json: any): CreateInventoryCsvImportResponseProblems {
	return CreateInventoryCsvImportResponseProblemsFromJSONTyped(json, false);
}
export function CreateInventoryCsvImportResponseProblemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryCsvImportResponseProblems {
	if (json == null) return json;
	return {
		'line': json['line'],
		'message': json['message'],
	};
}
export function CreateInventoryCsvImportResponseProblemsToJSON(value?: CreateInventoryCsvImportResponseProblems | null): any {
	if (value == null) return value;
	return {
		'line': value.line,
		'message': value.message,
	};
}
