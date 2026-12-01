import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldExperienceGalleryRoleItem,
  UpdateWorldExperienceGalleryRoleItemFromJSON,
  UpdateWorldExperienceGalleryRoleItemFromJSONTyped,
  UpdateWorldExperienceGalleryRoleItemToJSON,
} from '../world/UpdateWorldExperienceGalleryRoleItem.ts';

export interface WorldExperienceGalleryResponse {
  data: UpdateWorldExperienceGalleryRoleItem;
}

export function WorldExperienceGalleryResponseFromJSON(json: any): WorldExperienceGalleryResponse {
  return WorldExperienceGalleryResponseFromJSONTyped(json, false);
}

export function WorldExperienceGalleryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceGalleryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldExperienceGalleryRoleItemFromJSON(json['data']),
  };
}

export function WorldExperienceGalleryResponseToJSON(value?: WorldExperienceGalleryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldExperienceGalleryRoleItemToJSON(value.data),
  };
}

