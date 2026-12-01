export interface CreateWorldGamePackageUnpublishResponseData {
	published: boolean;
	unpublishedAt: Date;
}
export function CreateWorldGamePackageUnpublishResponseDataFromJSON(json: any): CreateWorldGamePackageUnpublishResponseData {
	return CreateWorldGamePackageUnpublishResponseDataFromJSONTyped(json, false);
}
export function CreateWorldGamePackageUnpublishResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageUnpublishResponseData {
	if (json == null) return json;
	return {
		'published': json['published'],
		'unpublishedAt': (new Date(json['unpublishedAt'])),
	};
}
export function CreateWorldGamePackageUnpublishResponseDataToJSON(value?: CreateWorldGamePackageUnpublishResponseData | null): any {
	if (value == null) return value;
	return {
		'published': value.published,
		'unpublishedAt': (value.unpublishedAt.toISOString()),
	};
}
