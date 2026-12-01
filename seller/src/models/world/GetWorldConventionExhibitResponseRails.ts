import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldConventionExhibitResponseRailsEffectiveItem,
  GetWorldConventionExhibitResponseRailsEffectiveItemFromJSON,
  GetWorldConventionExhibitResponseRailsEffectiveItemFromJSONTyped,
  GetWorldConventionExhibitResponseRailsEffectiveItemToJSON,
} from './GetWorldConventionExhibitResponseRailsEffectiveItem.ts';

export interface GetWorldConventionExhibitResponseRails {
  effective: Array<GetWorldConventionExhibitResponseRailsEffectiveItem>;
  showCbxNotLive: boolean;
}

export function GetWorldConventionExhibitResponseRailsFromJSON(json: any): GetWorldConventionExhibitResponseRails {
  return GetWorldConventionExhibitResponseRailsFromJSONTyped(json, false);
}

export function GetWorldConventionExhibitResponseRailsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionExhibitResponseRails {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'effective': ((json['effective'] as Array<any>).map(GetWorldConventionExhibitResponseRailsEffectiveItemFromJSON)),
    'showCbxNotLive': json['showCbxNotLive'],
  };
}

export function GetWorldConventionExhibitResponseRailsToJSON(value?: GetWorldConventionExhibitResponseRails | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'effective': ((value.effective as Array<any>).map(GetWorldConventionExhibitResponseRailsEffectiveItemToJSON)),
    'showCbxNotLive': value.showCbxNotLive,
  };
}

