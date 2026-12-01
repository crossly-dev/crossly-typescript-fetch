export interface GetDeveloperAppReviewResponseDataHistory {
	id: string;
	subject: GetDeveloperAppReviewResponseDataHistorySubjectEnum;
	action: string;
	byCrossly: boolean;
	notes?: string | null;
	metadata: { [key: string]: any; };
	createdAt: string;
}
export enum GetDeveloperAppReviewResponseDataHistorySubjectEnum {
	Verification = 'verification',
	Certification = 'certification',
	ConformanceRun = 'conformance_run'
}
export function GetDeveloperAppReviewResponseDataHistoryFromJSON(json: any): GetDeveloperAppReviewResponseDataHistory {
	return GetDeveloperAppReviewResponseDataHistoryFromJSONTyped(json, false);
}
export function GetDeveloperAppReviewResponseDataHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppReviewResponseDataHistory {
	if (json == null) return json;
	return {
		'id': json['id'],
		'subject': json['subject'],
		'action': json['action'],
		'byCrossly': json['byCrossly'],
		'notes': json['notes'] ?? undefined,
		'metadata': json['metadata'],
		'createdAt': json['createdAt'],
	};
}
export function GetDeveloperAppReviewResponseDataHistoryToJSON(value?: GetDeveloperAppReviewResponseDataHistory | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'subject': value.subject,
		'action': value.action,
		'byCrossly': value.byCrossly,
		'notes': value.notes,
		'metadata': value.metadata,
		'createdAt': value.createdAt,
	};
}
