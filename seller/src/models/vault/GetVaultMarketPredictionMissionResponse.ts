import { GetVaultMarketPredictionMissionResponseMissions, GetVaultMarketPredictionMissionResponseMissionsFromJSON, GetVaultMarketPredictionMissionResponseMissionsToJSON } from './GetVaultMarketPredictionMissionResponseMissions.ts';
import { GetVaultMarketPredictionMissionResponseReward, GetVaultMarketPredictionMissionResponseRewardFromJSON, GetVaultMarketPredictionMissionResponseRewardToJSON } from './GetVaultMarketPredictionMissionResponseReward.ts';
export interface GetVaultMarketPredictionMissionResponse {
	missions: Array<GetVaultMarketPredictionMissionResponseMissions>;
	reward: GetVaultMarketPredictionMissionResponseReward;
	playMoney: boolean;
}
export function GetVaultMarketPredictionMissionResponseFromJSON(json: any): GetVaultMarketPredictionMissionResponse {
	return GetVaultMarketPredictionMissionResponseFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionMissionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionMissionResponse {
	if (json == null) return json;
	return {
		'missions': ((json['missions'] as Array<any>).map(GetVaultMarketPredictionMissionResponseMissionsFromJSON)),
		'reward': GetVaultMarketPredictionMissionResponseRewardFromJSON(json['reward']),
		'playMoney': json['playMoney'],
	};
}
export function GetVaultMarketPredictionMissionResponseToJSON(value?: GetVaultMarketPredictionMissionResponse | null): any {
	if (value == null) return value;
	return {
		'missions': ((value.missions as Array<any>).map(GetVaultMarketPredictionMissionResponseMissionsToJSON)),
		'reward': GetVaultMarketPredictionMissionResponseRewardToJSON(value.reward),
		'playMoney': value.playMoney,
	};
}
