export interface CreateWorldPackageToolboxRequest {
	priceCents?: number;
	tags?: Array<string>;
	notes?: string;
}
export function CreateWorldPackageToolboxRequestFromJSON(json: any): CreateWorldPackageToolboxRequest {
	return CreateWorldPackageToolboxRequestFromJSONTyped(json, false);
}
export function CreateWorldPackageToolboxRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPackageToolboxRequest {
	if (json == null) return json;
	return {
		'priceCents': json['priceCents'] ?? undefined,
		'tags': json['tags'] ?? undefined,
		'notes': json['notes'] ?? undefined,
	};
}
export function CreateWorldPackageToolboxRequestToJSON(value?: CreateWorldPackageToolboxRequest | null): any {
	if (value == null) return value;
	return {
		'priceCents': value.priceCents,
		'tags': value.tags,
		'notes': value.notes,
	};
}
