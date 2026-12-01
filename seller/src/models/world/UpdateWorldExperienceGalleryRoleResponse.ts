import { exists, mapValues } from '../../runtime.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';
import {
  UpdateWorldExperienceGalleryRoleItem,
  UpdateWorldExperienceGalleryRoleItemFromJSON,
  UpdateWorldExperienceGalleryRoleItemFromJSONTyped,
  UpdateWorldExperienceGalleryRoleItemToJSON,
} from './UpdateWorldExperienceGalleryRoleItem.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface UpdateWorldExperienceGalleryRoleResponse {
  /**
   * The rows.
   */
  data: Array<UpdateWorldExperienceGalleryRoleItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function UpdateWorldExperienceGalleryRoleResponseFromJSON(json: any): UpdateWorldExperienceGalleryRoleResponse {
  return UpdateWorldExperienceGalleryRoleResponseFromJSONTyped(json, false);
}

export function UpdateWorldExperienceGalleryRoleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceGalleryRoleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(UpdateWorldExperienceGalleryRoleItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function UpdateWorldExperienceGalleryRoleResponseToJSON(value?: UpdateWorldExperienceGalleryRoleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(UpdateWorldExperienceGalleryRoleItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

