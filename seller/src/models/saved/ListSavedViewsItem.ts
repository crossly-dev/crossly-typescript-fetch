import { exists, mapValues } from '../../runtime.ts';
export interface ListSavedViewsItem {
  id: string;
  /**
   * The account (team owner) the view belongs to.
   */
  userId: string;
  storeId?: string | null;
  resource: string;
  name: string;
  filters: { [key: string]: any; };
  viewMode?: string | null;
  visibility: ListSavedViewsItemVisibilityEnum;
  pinned: boolean;
  /**
   * The caller's own default for this page (per member).
   */
  isDefault: boolean;
  sortOrder: number;
  createdByUserId?: string | null;
  /**
   * The caller saved it (or it predates teams), so they may rename, pin, share or delete it.
   */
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'userId': json['userId'],
    'storeId': !exists(json, 'storeId') ? undefined : json['storeId'],
    'resource': json['resource'],
    'name': json['name'],
    'filters': json['filters'],
    'viewMode': !exists(json, 'viewMode') ? undefined : json['viewMode'],
    'visibility': json['visibility'],
    'pinned': json['pinned'],
    'isDefault': json['isDefault'],
    'sortOrder': json['sortOrder'],
    'createdByUserId': !exists(json, 'createdByUserId') ? undefined : json['createdByUserId'],
    'canEdit': json['canEdit'],
  };
}

export function ListSavedViewsItemToJSON(value?: ListSavedViewsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

