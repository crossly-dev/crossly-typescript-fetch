import { exists, mapValues } from '../../runtime.ts';
export interface UpdateHotspotRequestSpots {
  platformListingId: string;
  x: number;
  y: number;
  label?: string | null;
}

export function UpdateHotspotRequestSpotsFromJSON(json: any): UpdateHotspotRequestSpots {
  return UpdateHotspotRequestSpotsFromJSONTyped(json, false);
}

export function UpdateHotspotRequestSpotsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateHotspotRequestSpots {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'x': json['x'],
    'y': json['y'],
    'label': !exists(json, 'label') ? undefined : json['label'],
  };
}

export function UpdateHotspotRequestSpotsToJSON(value?: UpdateHotspotRequestSpots | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'x': value.x,
    'y': value.y,
    'label': value.label,
  };
}

