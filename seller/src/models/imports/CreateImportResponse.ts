export interface CreateImportResponse {
	jobId: string;
	platform: string;
	status: string;
}
export function CreateImportResponseFromJSON(json: any): CreateImportResponse {
	return CreateImportResponseFromJSONTyped(json, false);
}
export function CreateImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateImportResponse {
	if (json == null) return json;
	return {
		'jobId': json['jobId'],
		'platform': json['platform'],
		'status': json['status'],
	};
}
export function CreateImportResponseToJSON(value?: CreateImportResponse | null): any {
	if (value == null) return value;
	return {
		'jobId': value.jobId,
		'platform': value.platform,
		'status': value.status,
	};
}
