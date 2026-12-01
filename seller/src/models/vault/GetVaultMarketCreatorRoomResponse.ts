import { exists } from '../../runtime.ts';
import { GetVaultMarketCreatorRoomResponseRoom, GetVaultMarketCreatorRoomResponseRoomFromJSON, GetVaultMarketCreatorRoomResponseRoomToJSON } from './GetVaultMarketCreatorRoomResponseRoom.ts';
export interface GetVaultMarketCreatorRoomResponse {
	room?: GetVaultMarketCreatorRoomResponseRoom | null;
	profilePublic: boolean;
	handle?: string | null;
}
export function GetVaultMarketCreatorRoomResponseFromJSON(json: any): GetVaultMarketCreatorRoomResponse {
	return GetVaultMarketCreatorRoomResponseFromJSONTyped(json, false);
}
export function GetVaultMarketCreatorRoomResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCreatorRoomResponse {
	if (json == null) return json;
	return {
		'room': !exists(json, 'room') ? undefined : GetVaultMarketCreatorRoomResponseRoomFromJSON(json['room']),
		'profilePublic': json['profilePublic'],
		'handle': json['handle'] ?? undefined,
	};
}
export function GetVaultMarketCreatorRoomResponseToJSON(value?: GetVaultMarketCreatorRoomResponse | null): any {
	if (value == null) return value;
	return {
		'room': GetVaultMarketCreatorRoomResponseRoomToJSON(value.room),
		'profilePublic': value.profilePublic,
		'handle': value.handle,
	};
}
