export interface CreateRestockPromptRepublishResponse {
	message: string;
	platforms: Array<string>;
	remainingPlatforms: Array<string>;
	jobIds: Array<string>;
	bulkJobId?: string | null;
}
export function CreateRestockPromptRepublishResponseFromJSON(json: any): CreateRestockPromptRepublishResponse {
	return CreateRestockPromptRepublishResponseFromJSONTyped(json, false);
}
export function CreateRestockPromptRepublishResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockPromptRepublishResponse {
	if (json == null) return json;
	return {
		'message': json['message'],
		'platforms': json['platforms'],
		'remainingPlatforms': json['remainingPlatforms'],
		'jobIds': json['jobIds'],
		'bulkJobId': json['bulkJobId'] ?? undefined,
	};
}
export function CreateRestockPromptRepublishResponseToJSON(value?: CreateRestockPromptRepublishResponse | null): any {
	if (value == null) return value;
	return {
		'message': value.message,
		'platforms': value.platforms,
		'remainingPlatforms': value.remainingPlatforms,
		'jobIds': value.jobIds,
		'bulkJobId': value.bulkJobId,
	};
}
