export interface CreateAutomationPauseRequest {
	until?: string | null;
}
export function CreateAutomationPauseRequestFromJSON(json: any): CreateAutomationPauseRequest {
	return CreateAutomationPauseRequestFromJSONTyped(json, false);
}
export function CreateAutomationPauseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationPauseRequest {
	if (json == null) return json;
	return {
		'until': json['until'] ?? undefined,
	};
}
export function CreateAutomationPauseRequestToJSON(value?: CreateAutomationPauseRequest | null): any {
	if (value == null) return value;
	return {
		'until': value.until,
	};
}
