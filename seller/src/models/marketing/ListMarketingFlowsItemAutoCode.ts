export interface ListMarketingFlowsItemAutoCode {
	enabled: boolean;
	percentOff: number;
}
export function ListMarketingFlowsItemAutoCodeFromJSON(json: any): ListMarketingFlowsItemAutoCode {
	return ListMarketingFlowsItemAutoCodeFromJSONTyped(json, false);
}
export function ListMarketingFlowsItemAutoCodeFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketingFlowsItemAutoCode {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'percentOff': json['percentOff'],
	};
}
export function ListMarketingFlowsItemAutoCodeToJSON(value?: ListMarketingFlowsItemAutoCode | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'percentOff': value.percentOff,
	};
}
