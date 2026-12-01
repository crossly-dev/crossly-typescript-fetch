import { GetAutomationRuleExportByIdResponse, GetAutomationRuleExportByIdResponseFromJSON, GetAutomationRuleExportByIdResponseToJSON } from './GetAutomationRuleExportByIdResponse.ts';
export interface GetAutomationRuleExportResponse {
	$schema: string;
	schemaVersion: number;
	exportedAt: string;
	recipes: Array<GetAutomationRuleExportByIdResponse>;
}
export function GetAutomationRuleExportResponseFromJSON(json: any): GetAutomationRuleExportResponse {
	return GetAutomationRuleExportResponseFromJSONTyped(json, false);
}
export function GetAutomationRuleExportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationRuleExportResponse {
	if (json == null) return json;
	return {
		'$schema': json['$schema'],
		'schemaVersion': json['schemaVersion'],
		'exportedAt': json['exportedAt'],
		'recipes': ((json['recipes'] as Array<any>).map(GetAutomationRuleExportByIdResponseFromJSON)),
	};
}
export function GetAutomationRuleExportResponseToJSON(value?: GetAutomationRuleExportResponse | null): any {
	if (value == null) return value;
	return {
		'$schema': value.$schema,
		'schemaVersion': value.schemaVersion,
		'exportedAt': value.exportedAt,
		'recipes': ((value.recipes as Array<any>).map(GetAutomationRuleExportByIdResponseToJSON)),
	};
}
