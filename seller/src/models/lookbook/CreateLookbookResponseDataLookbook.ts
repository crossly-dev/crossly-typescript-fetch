export interface CreateLookbookResponseDataLookbook {
	id: string;
	slug: string;
	title: string;
	description?: string | null;
	coverImageUrl?: string | null;
	isPublished: boolean;
	publicUrl: string;
}
export function CreateLookbookResponseDataLookbookFromJSON(json: any): CreateLookbookResponseDataLookbook {
	return CreateLookbookResponseDataLookbookFromJSONTyped(json, false);
}
export function CreateLookbookResponseDataLookbookFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookResponseDataLookbook {
	if (json == null) return json;
	return {
		'id': json['id'],
		'slug': json['slug'],
		'title': json['title'],
		'description': json['description'] ?? undefined,
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'isPublished': json['isPublished'],
		'publicUrl': json['publicUrl'],
	};
}
export function CreateLookbookResponseDataLookbookToJSON(value?: CreateLookbookResponseDataLookbook | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'slug': value.slug,
		'title': value.title,
		'description': value.description,
		'coverImageUrl': value.coverImageUrl,
		'isPublished': value.isPublished,
		'publicUrl': value.publicUrl,
	};
}
