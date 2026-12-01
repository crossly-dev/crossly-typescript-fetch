export interface UpdateListingResponseJobs {
	platform: string;
	jobId: string;
	marketplaceId?: string | null;
}
export function UpdateListingResponseJobsFromJSON(json: any): UpdateListingResponseJobs {
	return UpdateListingResponseJobsFromJSONTyped(json, false);
}
export function UpdateListingResponseJobsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingResponseJobs {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'jobId': json['jobId'],
		'marketplaceId': json['marketplaceId'] ?? undefined,
	};
}
export function UpdateListingResponseJobsToJSON(value?: UpdateListingResponseJobs | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'jobId': value.jobId,
		'marketplaceId': value.marketplaceId,
	};
}
