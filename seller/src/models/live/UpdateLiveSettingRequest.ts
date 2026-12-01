import { exists } from '../../runtime.ts';
import { UpdateLiveSettingRequestGiveaway, UpdateLiveSettingRequestGiveawayFromJSON, UpdateLiveSettingRequestGiveawayToJSON } from './UpdateLiveSettingRequestGiveaway.ts';
export interface UpdateLiveSettingRequest {
	auctionSeconds?: number;
	chatBannedKeywords?: Array<string>;
	giveaway?: UpdateLiveSettingRequestGiveaway;
}
export function UpdateLiveSettingRequestFromJSON(json: any): UpdateLiveSettingRequest {
	return UpdateLiveSettingRequestFromJSONTyped(json, false);
}
export function UpdateLiveSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLiveSettingRequest {
	if (json == null) return json;
	return {
		'auctionSeconds': json['auctionSeconds'] ?? undefined,
		'chatBannedKeywords': json['chatBannedKeywords'] ?? undefined,
		'giveaway': !exists(json, 'giveaway') ? undefined : UpdateLiveSettingRequestGiveawayFromJSON(json['giveaway']),
	};
}
export function UpdateLiveSettingRequestToJSON(value?: UpdateLiveSettingRequest | null): any {
	if (value == null) return value;
	return {
		'auctionSeconds': value.auctionSeconds,
		'chatBannedKeywords': value.chatBannedKeywords,
		'giveaway': UpdateLiveSettingRequestGiveawayToJSON(value.giveaway),
	};
}
