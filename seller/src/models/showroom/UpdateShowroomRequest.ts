import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateShowroomRequestFixtures,
  UpdateShowroomRequestFixturesFromJSON,
  UpdateShowroomRequestFixturesFromJSONTyped,
  UpdateShowroomRequestFixturesToJSON,
} from './UpdateShowroomRequestFixtures.ts';
import {
  UpdateShowroomRequestPlacements,
  UpdateShowroomRequestPlacementsFromJSON,
  UpdateShowroomRequestPlacementsFromJSONTyped,
  UpdateShowroomRequestPlacementsToJSON,
} from './UpdateShowroomRequestPlacements.ts';
import {
  UpdateShowroomRequestRoom,
  UpdateShowroomRequestRoomFromJSON,
  UpdateShowroomRequestRoomFromJSONTyped,
  UpdateShowroomRequestRoomToJSON,
} from './UpdateShowroomRequestRoom.ts';
import {
  UpdateShowroomRequestSettings,
  UpdateShowroomRequestSettingsFromJSON,
  UpdateShowroomRequestSettingsFromJSONTyped,
  UpdateShowroomRequestSettingsToJSON,
} from './UpdateShowroomRequestSettings.ts';

export interface UpdateShowroomRequest {
  room: UpdateShowroomRequestRoom;
  fixtures: Array<UpdateShowroomRequestFixtures>;
  placements: Array<UpdateShowroomRequestPlacements>;
  settings: UpdateShowroomRequestSettings;
  expectedVersion?: string;
}

export function UpdateShowroomRequestFromJSON(json: any): UpdateShowroomRequest {
  return UpdateShowroomRequestFromJSONTyped(json, false);
}

export function UpdateShowroomRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroomRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'room': UpdateShowroomRequestRoomFromJSON(json['room']),
    'fixtures': ((json['fixtures'] as Array<any>).map(UpdateShowroomRequestFixturesFromJSON)),
    'placements': ((json['placements'] as Array<any>).map(UpdateShowroomRequestPlacementsFromJSON)),
    'settings': UpdateShowroomRequestSettingsFromJSON(json['settings']),
    'expectedVersion': !exists(json, 'expectedVersion') ? undefined : json['expectedVersion'],
  };
}

export function UpdateShowroomRequestToJSON(value?: UpdateShowroomRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'room': UpdateShowroomRequestRoomToJSON(value.room),
    'fixtures': ((value.fixtures as Array<any>).map(UpdateShowroomRequestFixturesToJSON)),
    'placements': ((value.placements as Array<any>).map(UpdateShowroomRequestPlacementsToJSON)),
    'settings': UpdateShowroomRequestSettingsToJSON(value.settings),
    'expectedVersion': value.expectedVersion,
  };
}

