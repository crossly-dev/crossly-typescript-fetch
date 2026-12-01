export interface ReasonRequest2 {
	reason?: string;
}
export function ReasonRequest2FromJSON(json: any): ReasonRequest2 {
	return ReasonRequest2FromJSONTyped(json, false);
}
export function ReasonRequest2FromJSONTyped(json: any, ignoreDiscriminator: boolean): ReasonRequest2 {
	if (json == null) return json;
	return {
		'reason': json['reason'] ?? undefined,
	};
}
export function ReasonRequest2ToJSON(value?: ReasonRequest2 | null): any {
	if (value == null) return value;
	return {
		'reason': value.reason,
	};
}
