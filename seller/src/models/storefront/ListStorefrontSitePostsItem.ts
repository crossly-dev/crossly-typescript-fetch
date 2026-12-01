export interface ListStorefrontSitePostsItem {
	id: string;
	slug: string;
	status: ListStorefrontSitePostsItemStatusEnum;
	title: string;
	excerpt: string;
	coverImageUrl?: string | null;
	tags: Array<string>;
	publishedAt?: string | null;
	updatedAt: string;
	hasUnpublishedChanges: boolean;
}
export enum ListStorefrontSitePostsItemStatusEnum {
	Draft = 'draft',
	Published = 'published'
}
export function ListStorefrontSitePostsItemFromJSON(json: any): ListStorefrontSitePostsItem {
	return ListStorefrontSitePostsItemFromJSONTyped(json, false);
}
export function ListStorefrontSitePostsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontSitePostsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'slug': json['slug'],
		'status': json['status'],
		'title': json['title'],
		'excerpt': json['excerpt'],
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'tags': json['tags'],
		'publishedAt': json['publishedAt'] ?? undefined,
		'updatedAt': json['updatedAt'],
		'hasUnpublishedChanges': json['hasUnpublishedChanges'],
	};
}
export function ListStorefrontSitePostsItemToJSON(value?: ListStorefrontSitePostsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'slug': value.slug,
		'status': value.status,
		'title': value.title,
		'excerpt': value.excerpt,
		'coverImageUrl': value.coverImageUrl,
		'tags': value.tags,
		'publishedAt': value.publishedAt,
		'updatedAt': value.updatedAt,
		'hasUnpublishedChanges': value.hasUnpublishedChanges,
	};
}
