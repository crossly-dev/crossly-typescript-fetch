import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorEntitlementResponseDataLimitsLiveItems,
  GetCreatorEntitlementResponseDataLimitsLiveItemsFromJSON,
  GetCreatorEntitlementResponseDataLimitsLiveItemsFromJSONTyped,
  GetCreatorEntitlementResponseDataLimitsLiveItemsToJSON,
} from './GetCreatorEntitlementResponseDataLimitsLiveItems.ts';

export interface GetCreatorEntitlementResponseDataLimits {
  liveItems?: GetCreatorEntitlementResponseDataLimitsLiveItems;
  experiences?: GetCreatorEntitlementResponseDataLimitsLiveItems;
  cardGames?: GetCreatorEntitlementResponseDataLimitsLiveItems;
  collaboratorsPerExperience?: GetCreatorEntitlementResponseDataLimitsLiveItems;
  testServerMinutesPerMonth?: GetCreatorEntitlementResponseDataLimitsLiveItems;
}

export function GetCreatorEntitlementResponseDataLimitsFromJSON(json: any): GetCreatorEntitlementResponseDataLimits {
  return GetCreatorEntitlementResponseDataLimitsFromJSONTyped(json, false);
}

export function GetCreatorEntitlementResponseDataLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorEntitlementResponseDataLimits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'liveItems': !exists(json, 'liveItems') ? undefined : GetCreatorEntitlementResponseDataLimitsLiveItemsFromJSON(json['liveItems']),
    'experiences': !exists(json, 'experiences') ? undefined : GetCreatorEntitlementResponseDataLimitsLiveItemsFromJSON(json['experiences']),
    'cardGames': !exists(json, 'cardGames') ? undefined : GetCreatorEntitlementResponseDataLimitsLiveItemsFromJSON(json['cardGames']),
    'collaboratorsPerExperience': !exists(json, 'collaboratorsPerExperience') ? undefined : GetCreatorEntitlementResponseDataLimitsLiveItemsFromJSON(json['collaboratorsPerExperience']),
    'testServerMinutesPerMonth': !exists(json, 'testServerMinutesPerMonth') ? undefined : GetCreatorEntitlementResponseDataLimitsLiveItemsFromJSON(json['testServerMinutesPerMonth']),
  };
}

export function GetCreatorEntitlementResponseDataLimitsToJSON(value?: GetCreatorEntitlementResponseDataLimits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'liveItems': GetCreatorEntitlementResponseDataLimitsLiveItemsToJSON(value.liveItems),
    'experiences': GetCreatorEntitlementResponseDataLimitsLiveItemsToJSON(value.experiences),
    'cardGames': GetCreatorEntitlementResponseDataLimitsLiveItemsToJSON(value.cardGames),
    'collaboratorsPerExperience': GetCreatorEntitlementResponseDataLimitsLiveItemsToJSON(value.collaboratorsPerExperience),
    'testServerMinutesPerMonth': GetCreatorEntitlementResponseDataLimitsLiveItemsToJSON(value.testServerMinutesPerMonth),
  };
}

