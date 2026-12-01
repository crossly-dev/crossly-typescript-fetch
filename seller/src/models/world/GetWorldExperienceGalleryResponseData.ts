import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceGalleryResponseDataLimits,
  GetWorldExperienceGalleryResponseDataLimitsFromJSON,
  GetWorldExperienceGalleryResponseDataLimitsFromJSONTyped,
  GetWorldExperienceGalleryResponseDataLimitsToJSON,
} from './GetWorldExperienceGalleryResponseDataLimits.ts';
import {
  UpdateWorldExperienceGalleryRoleItem,
  UpdateWorldExperienceGalleryRoleItemFromJSON,
  UpdateWorldExperienceGalleryRoleItemFromJSONTyped,
  UpdateWorldExperienceGalleryRoleItemToJSON,
} from './UpdateWorldExperienceGalleryRoleItem.ts';

export interface GetWorldExperienceGalleryResponseData {
  items: Array<UpdateWorldExperienceGalleryRoleItem>;
  limits: GetWorldExperienceGalleryResponseDataLimits;
}

export function GetWorldExperienceGalleryResponseDataFromJSON(json: any): GetWorldExperienceGalleryResponseData {
  return GetWorldExperienceGalleryResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperienceGalleryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceGalleryResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(UpdateWorldExperienceGalleryRoleItemFromJSON)),
    'limits': GetWorldExperienceGalleryResponseDataLimitsFromJSON(json['limits']),
  };
}

export function GetWorldExperienceGalleryResponseDataToJSON(value?: GetWorldExperienceGalleryResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(UpdateWorldExperienceGalleryRoleItemToJSON)),
    'limits': GetWorldExperienceGalleryResponseDataLimitsToJSON(value.limits),
  };
}

