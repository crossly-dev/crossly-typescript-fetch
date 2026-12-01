import { UpdateShowroomRequestFixtures, UpdateShowroomRequestFixturesFromJSON, UpdateShowroomRequestFixturesToJSON } from './UpdateShowroomRequestFixtures.ts';
import { UpdateShowroomRequestPlacements, UpdateShowroomRequestPlacementsFromJSON, UpdateShowroomRequestPlacementsToJSON } from './UpdateShowroomRequestPlacements.ts';
import { UpdateShowroomRequestRoom, UpdateShowroomRequestRoomFromJSON, UpdateShowroomRequestRoomToJSON } from './UpdateShowroomRequestRoom.ts';
import { UpdateShowroomRequestSettings, UpdateShowroomRequestSettingsFromJSON, UpdateShowroomRequestSettingsToJSON } from './UpdateShowroomRequestSettings.ts';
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
	if (json == null) return json;
	return {
		'room': UpdateShowroomRequestRoomFromJSON(json['room']),
		'fixtures': ((json['fixtures'] as Array<any>).map(UpdateShowroomRequestFixturesFromJSON)),
		'placements': ((json['placements'] as Array<any>).map(UpdateShowroomRequestPlacementsFromJSON)),
		'settings': UpdateShowroomRequestSettingsFromJSON(json['settings']),
		'expectedVersion': json['expectedVersion'] ?? undefined,
	};
}
export function UpdateShowroomRequestToJSON(value?: UpdateShowroomRequest | null): any {
	if (value == null) return value;
	return {
		'room': UpdateShowroomRequestRoomToJSON(value.room),
		'fixtures': ((value.fixtures as Array<any>).map(UpdateShowroomRequestFixturesToJSON)),
		'placements': ((value.placements as Array<any>).map(UpdateShowroomRequestPlacementsToJSON)),
		'settings': UpdateShowroomRequestSettingsToJSON(value.settings),
		'expectedVersion': value.expectedVersion,
	};
}
