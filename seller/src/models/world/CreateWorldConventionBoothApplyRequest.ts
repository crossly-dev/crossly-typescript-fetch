export interface CreateWorldConventionBoothApplyRequest {
	tierId: string;
	note?: string | null;
	categories?: Array<string>;
}
export function CreateWorldConventionBoothApplyRequestFromJSON(json: any): CreateWorldConventionBoothApplyRequest {
	return CreateWorldConventionBoothApplyRequestFromJSONTyped(json, false);
}
export function CreateWorldConventionBoothApplyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionBoothApplyRequest {
	if (json == null) return json;
	return {
		'tierId': json['tierId'],
		'note': json['note'] ?? undefined,
		'categories': json['categories'] ?? undefined,
	};
}
export function CreateWorldConventionBoothApplyRequestToJSON(value?: CreateWorldConventionBoothApplyRequest | null): any {
	if (value == null) return value;
	return {
		'tierId': value.tierId,
		'note': value.note,
		'categories': value.categories,
	};
}
