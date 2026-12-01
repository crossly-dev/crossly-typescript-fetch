export interface ListSavedViewsItem {
	id: string;
	/** The account (team owner) the view belongs to. */
	userId: string;
	storeId?: string | null;
	resource: string;
	name: string;
	filters: { [key: string]: any; };
	viewMode?: string | null;
	visibility: ListSavedViewsItemVisibilityEnum;
	pinned: boolean;
	/** The caller's own default for this page (per member). */
	isDefault: boolean;
	sortOrder: number;
	createdByUserId?: string | null;
	/** The caller saved it (or it predates teams), so they may rename, pin, share or delete it. */
	canEdit: boolean;
}
export enum ListSavedViewsItemVisibilityEnum {
	Private = 'private',
	Store = 'store'
}
export function ListSavedViewsItemFromJSON(json: any): ListSavedViewsItem {
	return ListSavedViewsItemFromJSONTyped(json, false);
}
export function ListSavedViewsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSavedViewsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'userId': json['userId'],
		'storeId': json['storeId'] ?? undefined,
		'resource': json['resource'],
		'name': json['name'],
		'filters': json['filters'],
		'viewMode': json['viewMode'] ?? undefined,
		'visibility': json['visibility'],
		'pinned': json['pinned'],
		'isDefault': json['isDefault'],
		'sortOrder': json['sortOrder'],
		'createdByUserId': json['createdByUserId'] ?? undefined,
		'canEdit': json['canEdit'],
	};
}
export function ListSavedViewsItemToJSON(value?: ListSavedViewsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'userId': value.userId,
		'storeId': value.storeId,
		'resource': value.resource,
		'name': value.name,
		'filters': value.filters,
		'viewMode': value.viewMode,
		'visibility': value.visibility,
		'pinned': value.pinned,
		'isDefault': value.isDefault,
		'sortOrder': value.sortOrder,
		'createdByUserId': value.createdByUserId,
		'canEdit': value.canEdit,
	};
}
