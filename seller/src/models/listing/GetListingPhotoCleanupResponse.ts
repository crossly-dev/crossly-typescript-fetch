import { CreateListingPhotoVariantRevertResponse, CreateListingPhotoVariantRevertResponseFromJSON, CreateListingPhotoVariantRevertResponseToJSON } from './CreateListingPhotoVariantRevertResponse.ts';
export interface GetListingPhotoCleanupResponse {
	jobId: string;
	status: GetListingPhotoCleanupResponseStatusEnum;
	ops: Array<string>;
	photoScope: GetListingPhotoCleanupResponsePhotoScopeEnum;
	totalItems: number;
	completedItems: number;
	failedItems: number;
	lastError?: string | null;
	variants: Array<CreateListingPhotoVariantRevertResponse>;
	createdAt: string;
	finishedAt?: string | null;
}
export enum GetListingPhotoCleanupResponseStatusEnum {
	Partial = 'partial',
	Completed = 'completed',
	Failed = 'failed',
	Queued = 'queued',
	Running = 'running'
}/**
*/
export enum GetListingPhotoCleanupResponsePhotoScopeEnum {
	All = 'all',
	Cover = 'cover'
}
export function GetListingPhotoCleanupResponseFromJSON(json: any): GetListingPhotoCleanupResponse {
	return GetListingPhotoCleanupResponseFromJSONTyped(json, false);
}
export function GetListingPhotoCleanupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingPhotoCleanupResponse {
	if (json == null) return json;
	return {
		'jobId': json['jobId'],
		'status': json['status'],
		'ops': json['ops'],
		'photoScope': json['photoScope'],
		'totalItems': json['totalItems'],
		'completedItems': json['completedItems'],
		'failedItems': json['failedItems'],
		'lastError': json['lastError'] ?? undefined,
		'variants': ((json['variants'] as Array<any>).map(CreateListingPhotoVariantRevertResponseFromJSON)),
		'createdAt': json['createdAt'],
		'finishedAt': json['finishedAt'] ?? undefined,
	};
}
export function GetListingPhotoCleanupResponseToJSON(value?: GetListingPhotoCleanupResponse | null): any {
	if (value == null) return value;
	return {
		'jobId': value.jobId,
		'status': value.status,
		'ops': value.ops,
		'photoScope': value.photoScope,
		'totalItems': value.totalItems,
		'completedItems': value.completedItems,
		'failedItems': value.failedItems,
		'lastError': value.lastError,
		'variants': ((value.variants as Array<any>).map(CreateListingPhotoVariantRevertResponseToJSON)),
		'createdAt': value.createdAt,
		'finishedAt': value.finishedAt,
	};
}
