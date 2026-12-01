export interface GetCreatorItemTemplateResponseDataBudgetPhone {
	triangles: number;
	drawCalls: number;
}
export function GetCreatorItemTemplateResponseDataBudgetPhoneFromJSON(json: any): GetCreatorItemTemplateResponseDataBudgetPhone {
	return GetCreatorItemTemplateResponseDataBudgetPhoneFromJSONTyped(json, false);
}
export function GetCreatorItemTemplateResponseDataBudgetPhoneFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorItemTemplateResponseDataBudgetPhone {
	if (json == null) return json;
	return {
		'triangles': json['triangles'],
		'drawCalls': json['drawCalls'],
	};
}
export function GetCreatorItemTemplateResponseDataBudgetPhoneToJSON(value?: GetCreatorItemTemplateResponseDataBudgetPhone | null): any {
	if (value == null) return value;
	return {
		'triangles': value.triangles,
		'drawCalls': value.drawCalls,
	};
}
