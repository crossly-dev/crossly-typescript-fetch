import { exists } from '../../runtime.ts';
import { GetReputationMineResponseTop, GetReputationMineResponseTopFromJSON, GetReputationMineResponseTopToJSON } from './GetReputationMineResponseTop.ts';
import { GetReputationMineResponseTracks, GetReputationMineResponseTracksFromJSON, GetReputationMineResponseTracksToJSON } from './GetReputationMineResponseTracks.ts';
import { GetReputationMineResponseUnlocks, GetReputationMineResponseUnlocksFromJSON, GetReputationMineResponseUnlocksToJSON } from './GetReputationMineResponseUnlocks.ts';
export interface GetReputationMineResponse {
	computedAt?: string | null;
	unlocks: GetReputationMineResponseUnlocks;
	tracks: GetReputationMineResponseTracks;
	top?: GetReputationMineResponseTop | null;
}
export function GetReputationMineResponseFromJSON(json: any): GetReputationMineResponse {
	return GetReputationMineResponseFromJSONTyped(json, false);
}
export function GetReputationMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetReputationMineResponse {
	if (json == null) return json;
	return {
		'computedAt': json['computedAt'] ?? undefined,
		'unlocks': GetReputationMineResponseUnlocksFromJSON(json['unlocks']),
		'tracks': GetReputationMineResponseTracksFromJSON(json['tracks']),
		'top': !exists(json, 'top') ? undefined : GetReputationMineResponseTopFromJSON(json['top']),
	};
}
export function GetReputationMineResponseToJSON(value?: GetReputationMineResponse | null): any {
	if (value == null) return value;
	return {
		'computedAt': value.computedAt,
		'unlocks': GetReputationMineResponseUnlocksToJSON(value.unlocks),
		'tracks': GetReputationMineResponseTracksToJSON(value.tracks),
		'top': GetReputationMineResponseTopToJSON(value.top),
	};
}
