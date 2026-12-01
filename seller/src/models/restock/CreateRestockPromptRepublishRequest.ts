export interface CreateRestockPromptRepublishRequest {
	platforms: Array<string>;
	/** See CrosspostInputSchema — same opt-in for eBay overage. */
	confirmOverFreeQuota?: boolean;
}
export function CreateRestockPromptRepublishRequestFromJSON(json: any): CreateRestockPromptRepublishRequest {
	return CreateRestockPromptRepublishRequestFromJSONTyped(json, false);
}
export function CreateRestockPromptRepublishRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockPromptRepublishRequest {
	if (json == null) return json;
	return {
		'platforms': json['platforms'],
		'confirmOverFreeQuota': json['confirmOverFreeQuota'] ?? undefined,
	};
}
export function CreateRestockPromptRepublishRequestToJSON(value?: CreateRestockPromptRepublishRequest | null): any {
	if (value == null) return value;
	return {
		'platforms': value.platforms,
		'confirmOverFreeQuota': value.confirmOverFreeQuota,
	};
}
