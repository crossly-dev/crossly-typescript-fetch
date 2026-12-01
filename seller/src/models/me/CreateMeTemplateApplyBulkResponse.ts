export interface CreateMeTemplateApplyBulkResponse {
	matched: number;
	updated: number;
	unchanged: number;
	bulkJobId?: string | null;
}
export function CreateMeTemplateApplyBulkResponseFromJSON(json: any): CreateMeTemplateApplyBulkResponse {
	return CreateMeTemplateApplyBulkResponseFromJSONTyped(json, false);
}
export function CreateMeTemplateApplyBulkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMeTemplateApplyBulkResponse {
	if (json == null) return json;
	return {
		'matched': json['matched'],
		'updated': json['updated'],
		'unchanged': json['unchanged'],
		'bulkJobId': json['bulkJobId'] ?? undefined,
	};
}
export function CreateMeTemplateApplyBulkResponseToJSON(value?: CreateMeTemplateApplyBulkResponse | null): any {
	if (value == null) return value;
	return {
		'matched': value.matched,
		'updated': value.updated,
		'unchanged': value.unchanged,
		'bulkJobId': value.bulkJobId,
	};
}
