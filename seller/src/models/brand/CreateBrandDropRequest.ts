export interface CreateBrandDropRequest {
	name: string;
	dropAt: string;
	description?: string | null;
	coverImageUrl?: string | null;
	platformListingIds?: Array<string>;
}
export function CreateBrandDropRequestFromJSON(json: any): CreateBrandDropRequest {
	return CreateBrandDropRequestFromJSONTyped(json, false);
}
export function CreateBrandDropRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandDropRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'dropAt': json['dropAt'],
		'description': json['description'] ?? undefined,
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'platformListingIds': json['platformListingIds'] ?? undefined,
	};
}
export function CreateBrandDropRequestToJSON(value?: CreateBrandDropRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'dropAt': value.dropAt,
		'description': value.description,
		'coverImageUrl': value.coverImageUrl,
		'platformListingIds': value.platformListingIds,
	};
}
