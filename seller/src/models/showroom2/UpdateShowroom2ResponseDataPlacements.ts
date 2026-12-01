import { exists, mapValues } from '../../runtime.ts';
export interface UpdateShowroom2ResponseDataPlacements {
  /**
   * False = placed by the automatic layout, not by a person.
   */
  pinned: boolean;
  listingId?: string | null;
  fixtureId: string;
  unit: number;
  slot: number;
  itemId: string;
  unitId?: string | null;
}

export function UpdateShowroom2ResponseDataPlacementsFromJSON(json: any): UpdateShowroom2ResponseDataPlacements {
  return UpdateShowroom2ResponseDataPlacementsFromJSONTyped(json, false);
}

export function UpdateShowroom2ResponseDataPlacementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroom2ResponseDataPlacements {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pinned': json['pinned'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'fixtureId': json['fixtureId'],
    'unit': json['unit'],
    'slot': json['slot'],
    'itemId': json['itemId'],
    'unitId': !exists(json, 'unitId') ? undefined : json['unitId'],
  };
}

export function UpdateShowroom2ResponseDataPlacementsToJSON(value?: UpdateShowroom2ResponseDataPlacements | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pinned': value.pinned,
    'listingId': value.listingId,
    'fixtureId': value.fixtureId,
    'unit': value.unit,
    'slot': value.slot,
    'itemId': value.itemId,
    'unitId': value.unitId,
  };
}

