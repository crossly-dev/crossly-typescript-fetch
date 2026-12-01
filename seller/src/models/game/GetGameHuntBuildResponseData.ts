import { exists, mapValues } from '../../runtime.ts';
import {
  GetGameEventSummaryResponseDataOneOfRules,
  GetGameEventSummaryResponseDataOneOfRulesFromJSON,
  GetGameEventSummaryResponseDataOneOfRulesFromJSONTyped,
  GetGameEventSummaryResponseDataOneOfRulesToJSON,
} from './GetGameEventSummaryResponseDataOneOfRules.ts';
import {
  GetGameHuntBuildResponseDataDoc,
  GetGameHuntBuildResponseDataDocFromJSON,
  GetGameHuntBuildResponseDataDocFromJSONTyped,
  GetGameHuntBuildResponseDataDocToJSON,
} from './GetGameHuntBuildResponseDataDoc.ts';
import {
  GetGameHuntBuildResponseDataPlace,
  GetGameHuntBuildResponseDataPlaceFromJSON,
  GetGameHuntBuildResponseDataPlaceFromJSONTyped,
  GetGameHuntBuildResponseDataPlaceToJSON,
} from './GetGameHuntBuildResponseDataPlace.ts';
import {
  GetGameHuntBuildResponseDataProblemsItem,
  GetGameHuntBuildResponseDataProblemsItemFromJSON,
  GetGameHuntBuildResponseDataProblemsItemFromJSONTyped,
  GetGameHuntBuildResponseDataProblemsItemToJSON,
} from './GetGameHuntBuildResponseDataProblemsItem.ts';
import {
  GetGameHuntBuildResponseDataRewardsItem,
  GetGameHuntBuildResponseDataRewardsItemFromJSON,
  GetGameHuntBuildResponseDataRewardsItemFromJSONTyped,
  GetGameHuntBuildResponseDataRewardsItemToJSON,
} from './GetGameHuntBuildResponseDataRewardsItem.ts';

export interface GetGameHuntBuildResponseData {
  huntId: string;
  title: string;
  status: GetGameHuntBuildResponseDataStatusEnum;
  place: GetGameHuntBuildResponseDataPlace;
  rules: GetGameEventSummaryResponseDataOneOfRules;
  rewards: Array<GetGameHuntBuildResponseDataRewardsItem>;
  doc: GetGameHuntBuildResponseDataDoc;
  /**
   * What stops publishing right now (empty when it can go live).
   */
  problems: Array<GetGameHuntBuildResponseDataProblemsItem>;
  buildLink: string;
}

export enum GetGameHuntBuildResponseDataStatusEnum {
  Draft = 'draft',
  Live = 'live',
  Ended = 'ended'
}

export function GetGameHuntBuildResponseDataFromJSON(json: any): GetGameHuntBuildResponseData {
  return GetGameHuntBuildResponseDataFromJSONTyped(json, false);
}

export function GetGameHuntBuildResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameHuntBuildResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'huntId': json['huntId'],
    'title': json['title'],
    'status': json['status'],
    'place': GetGameHuntBuildResponseDataPlaceFromJSON(json['place']),
    'rules': GetGameEventSummaryResponseDataOneOfRulesFromJSON(json['rules']),
    'rewards': ((json['rewards'] as Array<any>).map(GetGameHuntBuildResponseDataRewardsItemFromJSON)),
    'doc': GetGameHuntBuildResponseDataDocFromJSON(json['doc']),
    'problems': ((json['problems'] as Array<any>).map(GetGameHuntBuildResponseDataProblemsItemFromJSON)),
    'buildLink': json['buildLink'],
  };
}

export function GetGameHuntBuildResponseDataToJSON(value?: GetGameHuntBuildResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'huntId': value.huntId,
    'title': value.title,
    'status': value.status,
    'place': GetGameHuntBuildResponseDataPlaceToJSON(value.place),
    'rules': GetGameEventSummaryResponseDataOneOfRulesToJSON(value.rules),
    'rewards': ((value.rewards as Array<any>).map(GetGameHuntBuildResponseDataRewardsItemToJSON)),
    'doc': GetGameHuntBuildResponseDataDocToJSON(value.doc),
    'problems': ((value.problems as Array<any>).map(GetGameHuntBuildResponseDataProblemsItemToJSON)),
    'buildLink': value.buildLink,
  };
}

