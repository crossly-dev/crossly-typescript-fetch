export interface CreateInventoryAdjustResponseDataCascade {
	syncedPlatforms?: Array<string> | null;
	relistPlatforms?: Array<string> | null;
	restockPromptsCreated?: number | null;
	restockPromptIds?: Array<string> | null;
	reactivateJobs?: number | null;
	bulkJobId?: string | null;
	failed?: boolean | null;
	error?: string | null;
}
export function CreateInventoryAdjustResponseDataCascadeFromJSON(json: any): CreateInventoryAdjustResponseDataCascade {
	return CreateInventoryAdjustResponseDataCascadeFromJSONTyped(json, false);
}
export function CreateInventoryAdjustResponseDataCascadeFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryAdjustResponseDataCascade {
	if (json == null) return json;
	return {
		'syncedPlatforms': json['syncedPlatforms'] ?? undefined,
		'relistPlatforms': json['relistPlatforms'] ?? undefined,
		'restockPromptsCreated': json['restockPromptsCreated'] ?? undefined,
		'restockPromptIds': json['restockPromptIds'] ?? undefined,
		'reactivateJobs': json['reactivateJobs'] ?? undefined,
		'bulkJobId': json['bulkJobId'] ?? undefined,
		'failed': json['failed'] ?? undefined,
		'error': json['error'] ?? undefined,
	};
}
export function CreateInventoryAdjustResponseDataCascadeToJSON(value?: CreateInventoryAdjustResponseDataCascade | null): any {
	if (value == null) return value;
	return {
		'syncedPlatforms': value.syncedPlatforms,
		'relistPlatforms': value.relistPlatforms,
		'restockPromptsCreated': value.restockPromptsCreated,
		'restockPromptIds': value.restockPromptIds,
		'reactivateJobs': value.reactivateJobs,
		'bulkJobId': value.bulkJobId,
		'failed': value.failed,
		'error': value.error,
	};
}
