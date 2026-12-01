export interface GetPassportPrintResponseData {
	jobId: string;
	status: string;
	error?: string | null;
	completedAt?: string | null;
}
export function GetPassportPrintResponseDataFromJSON(json: any): GetPassportPrintResponseData {
	return GetPassportPrintResponseDataFromJSONTyped(json, false);
}
export function GetPassportPrintResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPassportPrintResponseData {
	if (json == null) return json;
	return {
		'jobId': json['jobId'],
		'status': json['status'],
		'error': json['error'] ?? undefined,
		'completedAt': json['completedAt'] ?? undefined,
	};
}
export function GetPassportPrintResponseDataToJSON(value?: GetPassportPrintResponseData | null): any {
	if (value == null) return value;
	return {
		'jobId': value.jobId,
		'status': value.status,
		'error': value.error,
		'completedAt': value.completedAt,
	};
}
