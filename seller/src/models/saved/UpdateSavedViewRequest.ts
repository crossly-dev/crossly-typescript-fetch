import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSavedViewRequestLayout,
  CreateSavedViewRequestLayoutFromJSON,
  CreateSavedViewRequestLayoutFromJSONTyped,
  CreateSavedViewRequestLayoutToJSON,
} from './CreateSavedViewRequestLayout.ts';

export interface UpdateSavedViewRequest {
  name?: string;
  filters?: { [key: string]: any; };
  viewMode?: string | null;
  layout?: CreateSavedViewRequestLayout | null;
  isDefault?: boolean;
  visibility?: UpdateSavedViewRequestVisibilityEnum;
  pinned?: boolean;
  sortOrder?: number;
}

export enum UpdateSavedViewRequestVisibilityEnum {
  Private = 'private',
  Store = 'store'
}

export function UpdateSavedViewRequestFromJSON(json: any): UpdateSavedViewRequest {
  return UpdateSavedViewRequestFromJSONTyped(json, false);
}

export function UpdateSavedViewRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSavedViewRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'filters': !exists(json, 'filters') ? undefined : json['filters'],
    'viewMode': !exists(json, 'viewMode') ? undefined : json['viewMode'],
    'layout': !exists(json, 'layout') ? undefined : CreateSavedViewRequestLayoutFromJSON(json['layout']),
    'isDefault': !exists(json, 'isDefault') ? undefined : json['isDefault'],
    'visibility': !exists(json, 'visibility') ? undefined : json['visibility'],
    'pinned': !exists(json, 'pinned') ? undefined : json['pinned'],
    'sortOrder': !exists(json, 'sortOrder') ? undefined : json['sortOrder'],
  };
}

export function UpdateSavedViewRequestToJSON(value?: UpdateSavedViewRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'filters': value.filters,
    'viewMode': value.viewMode,
    'layout': CreateSavedViewRequestLayoutToJSON(value.layout),
    'isDefault': value.isDefault,
    'visibility': value.visibility,
    'pinned': value.pinned,
    'sortOrder': value.sortOrder,
  };
}

