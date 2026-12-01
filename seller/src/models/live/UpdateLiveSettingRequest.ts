import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateLiveSettingRequestGiveaway,
  UpdateLiveSettingRequestGiveawayFromJSON,
  UpdateLiveSettingRequestGiveawayFromJSONTyped,
  UpdateLiveSettingRequestGiveawayToJSON,
} from './UpdateLiveSettingRequestGiveaway.ts';

export interface UpdateLiveSettingRequest {
  auctionSeconds?: number;
  chatBannedKeywords?: Array<string>;
  giveaway?: UpdateLiveSettingRequestGiveaway;
}

export function UpdateLiveSettingRequestFromJSON(json: any): UpdateLiveSettingRequest {
  return UpdateLiveSettingRequestFromJSONTyped(json, false);
}

export function UpdateLiveSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLiveSettingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'auctionSeconds': !exists(json, 'auctionSeconds') ? undefined : json['auctionSeconds'],
    'chatBannedKeywords': !exists(json, 'chatBannedKeywords') ? undefined : json['chatBannedKeywords'],
    'giveaway': !exists(json, 'giveaway') ? undefined : UpdateLiveSettingRequestGiveawayFromJSON(json['giveaway']),
  };
}

export function UpdateLiveSettingRequestToJSON(value?: UpdateLiveSettingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'auctionSeconds': value.auctionSeconds,
    'chatBannedKeywords': value.chatBannedKeywords,
    'giveaway': UpdateLiveSettingRequestGiveawayToJSON(value.giveaway),
  };
}

