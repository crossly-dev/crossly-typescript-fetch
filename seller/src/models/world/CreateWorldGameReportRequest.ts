export interface CreateWorldGameReportRequest {
	reason: string;
	detail?: string;
}
export function CreateWorldGameReportRequestFromJSON(json: any): CreateWorldGameReportRequest {
	return CreateWorldGameReportRequestFromJSONTyped(json, false);
}
export function CreateWorldGameReportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGameReportRequest {
	if (json == null) return json;
	return {
		'reason': json['reason'],
		'detail': json['detail'] ?? undefined,
	};
}
export function CreateWorldGameReportRequestToJSON(value?: CreateWorldGameReportRequest | null): any {
	if (value == null) return value;
	return {
		'reason': value.reason,
		'detail': value.detail,
	};
}
