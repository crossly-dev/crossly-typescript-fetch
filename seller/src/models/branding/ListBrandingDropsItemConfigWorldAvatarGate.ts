import { exists, mapValues } from '../../runtime.ts';
export interface ListBrandingDropsItemConfigWorldAvatarGate {
  minLevel?: number | null;
  wearableIds?: Array<string> | null;
}

export function ListBrandingDropsItemConfigWorldAvatarGateFromJSON(json: any): ListBrandingDropsItemConfigWorldAvatarGate {
  return ListBrandingDropsItemConfigWorldAvatarGateFromJSONTyped(json, false);
}

export function ListBrandingDropsItemConfigWorldAvatarGateFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigWorldAvatarGate {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minLevel': !exists(json, 'minLevel') ? undefined : json['minLevel'],
    'wearableIds': !exists(json, 'wearableIds') ? undefined : json['wearableIds'],
  };
}

export function ListBrandingDropsItemConfigWorldAvatarGateToJSON(value?: ListBrandingDropsItemConfigWorldAvatarGate | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minLevel': value.minLevel,
    'wearableIds': value.wearableIds,
  };
}

