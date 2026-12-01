import { UpdateBuyerCollectionSetLeaderboardResponseData, UpdateBuyerCollectionSetLeaderboardResponseDataFromJSON, UpdateBuyerCollectionSetLeaderboardResponseDataToJSON } from './UpdateBuyerCollectionSetLeaderboardResponseData.ts';
export interface UpdateBuyerCollectionSetLeaderboardResponse {
	data: UpdateBuyerCollectionSetLeaderboardResponseData;
}
export function UpdateBuyerCollectionSetLeaderboardResponseFromJSON(json: any): UpdateBuyerCollectionSetLeaderboardResponse {
	return UpdateBuyerCollectionSetLeaderboardResponseFromJSONTyped(json, false);
}
export function UpdateBuyerCollectionSetLeaderboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerCollectionSetLeaderboardResponse {
	if (json == null) return json;
	return {
		'data': UpdateBuyerCollectionSetLeaderboardResponseDataFromJSON(json['data']),
	};
}
export function UpdateBuyerCollectionSetLeaderboardResponseToJSON(value?: UpdateBuyerCollectionSetLeaderboardResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateBuyerCollectionSetLeaderboardResponseDataToJSON(value.data),
	};
}
