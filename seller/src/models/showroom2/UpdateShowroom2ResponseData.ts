import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateShowroom2ResponseDataFixtures,
  UpdateShowroom2ResponseDataFixturesFromJSON,
  UpdateShowroom2ResponseDataFixturesFromJSONTyped,
  UpdateShowroom2ResponseDataFixturesToJSON,
} from './UpdateShowroom2ResponseDataFixtures.ts';
import {
  UpdateShowroom2ResponseDataItems,
  UpdateShowroom2ResponseDataItemsFromJSON,
  UpdateShowroom2ResponseDataItemsFromJSONTyped,
  UpdateShowroom2ResponseDataItemsToJSON,
} from './UpdateShowroom2ResponseDataItems.ts';
import {
  UpdateShowroom2ResponseDataPlacements,
  UpdateShowroom2ResponseDataPlacementsFromJSON,
  UpdateShowroom2ResponseDataPlacementsFromJSONTyped,
  UpdateShowroom2ResponseDataPlacementsToJSON,
} from './UpdateShowroom2ResponseDataPlacements.ts';
import {
  UpdateShowroom2ResponseDataRoom,
  UpdateShowroom2ResponseDataRoomFromJSON,
  UpdateShowroom2ResponseDataRoomFromJSONTyped,
  UpdateShowroom2ResponseDataRoomToJSON,
} from './UpdateShowroom2ResponseDataRoom.ts';
import {
  UpdateShowroom2ResponseDataSettings,
  UpdateShowroom2ResponseDataSettingsFromJSON,
  UpdateShowroom2ResponseDataSettingsFromJSONTyped,
  UpdateShowroom2ResponseDataSettingsToJSON,
} from './UpdateShowroom2ResponseDataSettings.ts';
import {
  UpdateShowroom2ResponseDataStats,
  UpdateShowroom2ResponseDataStatsFromJSON,
  UpdateShowroom2ResponseDataStatsFromJSONTyped,
  UpdateShowroom2ResponseDataStatsToJSON,
} from './UpdateShowroom2ResponseDataStats.ts';

export interface UpdateShowroom2ResponseData {
  id: string;
  storefrontId?: string | null;
  /**
   * 0 = the store's primary showroom (several per store since WD2).
   */
  position?: number | null;
  /**
   * Optimistic-concurrency token: send it back as If-Match (or `expectedVersion`).
   */
  version: string;
  publicSlug?: string | null;
  room: UpdateShowroom2ResponseDataRoom;
  fixtures: Array<UpdateShowroom2ResponseDataFixtures>;
  placements: Array<UpdateShowroom2ResponseDataPlacements>;
  settings: UpdateShowroom2ResponseDataSettings;
  /**
   * The store's stock that can stand in the showroom.
   */
  items: Array<UpdateShowroom2ResponseDataItems>;
  /**
   * Items that did not fit anywhere.
   */
  unplaced: Array<string>;
  stats: UpdateShowroom2ResponseDataStats;
}

export function UpdateShowroom2ResponseDataFromJSON(json: any): UpdateShowroom2ResponseData {
  return UpdateShowroom2ResponseDataFromJSONTyped(json, false);
}

export function UpdateShowroom2ResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroom2ResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'position': !exists(json, 'position') ? undefined : json['position'],
    'version': json['version'],
    'publicSlug': !exists(json, 'publicSlug') ? undefined : json['publicSlug'],
    'room': UpdateShowroom2ResponseDataRoomFromJSON(json['room']),
    'fixtures': ((json['fixtures'] as Array<any>).map(UpdateShowroom2ResponseDataFixturesFromJSON)),
    'placements': ((json['placements'] as Array<any>).map(UpdateShowroom2ResponseDataPlacementsFromJSON)),
    'settings': UpdateShowroom2ResponseDataSettingsFromJSON(json['settings']),
    'items': ((json['items'] as Array<any>).map(UpdateShowroom2ResponseDataItemsFromJSON)),
    'unplaced': json['unplaced'],
    'stats': UpdateShowroom2ResponseDataStatsFromJSON(json['stats']),
  };
}

export function UpdateShowroom2ResponseDataToJSON(value?: UpdateShowroom2ResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'storefrontId': value.storefrontId,
    'position': value.position,
    'version': value.version,
    'publicSlug': value.publicSlug,
    'room': UpdateShowroom2ResponseDataRoomToJSON(value.room),
    'fixtures': ((value.fixtures as Array<any>).map(UpdateShowroom2ResponseDataFixturesToJSON)),
    'placements': ((value.placements as Array<any>).map(UpdateShowroom2ResponseDataPlacementsToJSON)),
    'settings': UpdateShowroom2ResponseDataSettingsToJSON(value.settings),
    'items': ((value.items as Array<any>).map(UpdateShowroom2ResponseDataItemsToJSON)),
    'unplaced': value.unplaced,
    'stats': UpdateShowroom2ResponseDataStatsToJSON(value.stats),
  };
}

