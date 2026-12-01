import { ListCreatorItemModelsItemReport, ListCreatorItemModelsItemReportFromJSON, ListCreatorItemModelsItemReportToJSON } from './ListCreatorItemModelsItemReport.ts';
export interface CreateCreatorItemModelCheckResponse {
	data: ListCreatorItemModelsItemReport;
}
export function CreateCreatorItemModelCheckResponseFromJSON(json: any): CreateCreatorItemModelCheckResponse {
	return CreateCreatorItemModelCheckResponseFromJSONTyped(json, false);
}
export function CreateCreatorItemModelCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorItemModelCheckResponse {
	if (json == null) return json;
	return {
		'data': ListCreatorItemModelsItemReportFromJSON(json['data']),
	};
}
export function CreateCreatorItemModelCheckResponseToJSON(value?: CreateCreatorItemModelCheckResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListCreatorItemModelsItemReportToJSON(value.data),
	};
}
