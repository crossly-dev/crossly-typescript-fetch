export interface ListStorefrontSectionsItem {
	id: string;
	createdAt: Date;
	updatedAt: Date;
	userId: string;
	storefrontId?: string | null;
	kind: string;
	title: string;
	visible: boolean;
	position: number;
	listingIds: Array<string>;
}
export function ListStorefrontSectionsItemFromJSON(json: any): ListStorefrontSectionsItem {
	return ListStorefrontSectionsItemFromJSONTyped(json, false);
}
export function ListStorefrontSectionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontSectionsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'updatedAt': (new Date(json['updatedAt'])),
		'userId': json['userId'],
		'storefrontId': json['storefrontId'] ?? undefined,
		'kind': json['kind'],
		'title': json['title'],
		'visible': json['visible'],
		'position': json['position'],
		'listingIds': json['listingIds'],
	};
}
export function ListStorefrontSectionsItemToJSON(value?: ListStorefrontSectionsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'updatedAt': (value.updatedAt.toISOString()),
		'userId': value.userId,
		'storefrontId': value.storefrontId,
		'kind': value.kind,
		'title': value.title,
		'visible': value.visible,
		'position': value.position,
		'listingIds': value.listingIds,
	};
}
