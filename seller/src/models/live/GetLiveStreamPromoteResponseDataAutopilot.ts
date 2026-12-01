/** The seller's "Promote my live show" workflow; null = nothing is sent automatically yet. */
export interface GetLiveStreamPromoteResponseDataAutopilot {
	workflowId: string;
	active: boolean;
}
export function GetLiveStreamPromoteResponseDataAutopilotFromJSON(json: any): GetLiveStreamPromoteResponseDataAutopilot {
	return GetLiveStreamPromoteResponseDataAutopilotFromJSONTyped(json, false);
}
export function GetLiveStreamPromoteResponseDataAutopilotFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamPromoteResponseDataAutopilot {
	if (json == null) return json;
	return {
		'workflowId': json['workflowId'],
		'active': json['active'],
	};
}
export function GetLiveStreamPromoteResponseDataAutopilotToJSON(value?: GetLiveStreamPromoteResponseDataAutopilot | null): any {
	if (value == null) return value;
	return {
		'workflowId': value.workflowId,
		'active': value.active,
	};
}
