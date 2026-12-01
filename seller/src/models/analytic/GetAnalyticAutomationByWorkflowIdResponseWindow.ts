export interface GetAnalyticAutomationByWorkflowIdResponseWindow {
	/** ISO instants. */
	from: string;
	to: string;
	attributionWindowDays: number;
}
export function GetAnalyticAutomationByWorkflowIdResponseWindowFromJSON(json: any): GetAnalyticAutomationByWorkflowIdResponseWindow {
	return GetAnalyticAutomationByWorkflowIdResponseWindowFromJSONTyped(json, false);
}
export function GetAnalyticAutomationByWorkflowIdResponseWindowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticAutomationByWorkflowIdResponseWindow {
	if (json == null) return json;
	return {
		'from': json['from'],
		'to': json['to'],
		'attributionWindowDays': json['attributionWindowDays'],
	};
}
export function GetAnalyticAutomationByWorkflowIdResponseWindowToJSON(value?: GetAnalyticAutomationByWorkflowIdResponseWindow | null): any {
	if (value == null) return value;
	return {
		'from': value.from,
		'to': value.to,
		'attributionWindowDays': value.attributionWindowDays,
	};
}
