export interface CreateMeTemplateApplyBulkRequest {
	ids: Array<string>;
	mode?: CreateMeTemplateApplyBulkRequestModeEnum;
}
export enum CreateMeTemplateApplyBulkRequestModeEnum {
	Overwrite = 'overwrite',
	FillEmpty = 'fill_empty'
}
export function CreateMeTemplateApplyBulkRequestFromJSON(json: any): CreateMeTemplateApplyBulkRequest {
	return CreateMeTemplateApplyBulkRequestFromJSONTyped(json, false);
}
export function CreateMeTemplateApplyBulkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMeTemplateApplyBulkRequest {
	if (json == null) return json;
	return {
		'ids': json['ids'],
		'mode': json['mode'] ?? undefined,
	};
}
export function CreateMeTemplateApplyBulkRequestToJSON(value?: CreateMeTemplateApplyBulkRequest | null): any {
	if (value == null) return value;
	return {
		'ids': value.ids,
		'mode': value.mode,
	};
}
