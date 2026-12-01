export interface GetWorldAttendantResponseDataAiKey {
	connected: boolean;
	provider?: string | null;
	model?: string | null;
	reason?: string | null;
}
export function GetWorldAttendantResponseDataAiKeyFromJSON(json: any): GetWorldAttendantResponseDataAiKey {
	return GetWorldAttendantResponseDataAiKeyFromJSONTyped(json, false);
}
export function GetWorldAttendantResponseDataAiKeyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseDataAiKey {
	if (json == null) return json;
	return {
		'connected': json['connected'],
		'provider': json['provider'] ?? undefined,
		'model': json['model'] ?? undefined,
		'reason': json['reason'] ?? undefined,
	};
}
export function GetWorldAttendantResponseDataAiKeyToJSON(value?: GetWorldAttendantResponseDataAiKey | null): any {
	if (value == null) return value;
	return {
		'connected': value.connected,
		'provider': value.provider,
		'model': value.model,
		'reason': value.reason,
	};
}
