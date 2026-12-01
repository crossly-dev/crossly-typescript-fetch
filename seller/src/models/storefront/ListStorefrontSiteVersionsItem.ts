import { exists, mapValues } from '../../runtime.ts';
export interface ListStorefrontSiteVersionsItem {
  id: string;
  createdAt: string;
  /**
   * 'publish' | 'autosave' | 'restore' | 'template'.
   */
  reason: ListStorefrontSiteVersionsItemReasonEnum;
  label?: string | null;
  byName?: string | null;
}

export enum ListStorefrontSiteVersionsItemReasonEnum {
  Template = 'template',
  Publish = 'publish',
  Restore = 'restore',
  Autosave = 'autosave'
}

export function ListStorefrontSiteVersionsItemFromJSON(json: any): ListStorefrontSiteVersionsItem {
  return ListStorefrontSiteVersionsItemFromJSONTyped(json, false);
}

export function ListStorefrontSiteVersionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontSiteVersionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': json['createdAt'],
    'reason': json['reason'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'byName': !exists(json, 'byName') ? undefined : json['byName'],
  };
}

export function ListStorefrontSiteVersionsItemToJSON(value?: ListStorefrontSiteVersionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': value.createdAt,
    'reason': value.reason,
    'label': value.label,
    'byName': value.byName,
  };
}

