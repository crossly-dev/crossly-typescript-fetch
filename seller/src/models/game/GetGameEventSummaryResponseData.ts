import { exists, mapValues } from '../../runtime.ts';
import {
  GetGameEventSummaryResponseDataOneOfPlace,
  GetGameEventSummaryResponseDataOneOfPlaceFromJSON,
  GetGameEventSummaryResponseDataOneOfPlaceFromJSONTyped,
  GetGameEventSummaryResponseDataOneOfPlaceToJSON,
} from './GetGameEventSummaryResponseDataOneOfPlace.ts';
import {
  GetGameEventSummaryResponseDataOneOfRewards,
  GetGameEventSummaryResponseDataOneOfRewardsFromJSON,
  GetGameEventSummaryResponseDataOneOfRewardsFromJSONTyped,
  GetGameEventSummaryResponseDataOneOfRewardsToJSON,
} from './GetGameEventSummaryResponseDataOneOfRewards.ts';
import {
  GetGameEventSummaryResponseDataOneOfRules,
  GetGameEventSummaryResponseDataOneOfRulesFromJSON,
  GetGameEventSummaryResponseDataOneOfRulesFromJSONTyped,
  GetGameEventSummaryResponseDataOneOfRulesToJSON,
} from './GetGameEventSummaryResponseDataOneOfRules.ts';
import {
  GetGameEventSummaryResponseDataOneOfWinners,
  GetGameEventSummaryResponseDataOneOfWinnersFromJSON,
  GetGameEventSummaryResponseDataOneOfWinnersFromJSONTyped,
  GetGameEventSummaryResponseDataOneOfWinnersToJSON,
} from './GetGameEventSummaryResponseDataOneOfWinners.ts';
import {
  NameSlug2,
  NameSlug2FromJSON,
  NameSlug2FromJSONTyped,
  NameSlug2ToJSON,
} from '../common/NameSlug2.ts';

export interface GetGameEventSummaryResponseData {
  kind: string;
  huntId?: string;
  status: string;
  place?: GetGameEventSummaryResponseDataOneOfPlace;
  coins?: number;
  clues?: number;
  players?: number;
  finishers?: number;
  winners?: Array<GetGameEventSummaryResponseDataOneOfWinners>;
  rewards?: Array<GetGameEventSummaryResponseDataOneOfRewards>;
  rules?: GetGameEventSummaryResponseDataOneOfRules;
  /**
   * The Worlds app link that opens the builder for this hunt.
   */
  buildLink?: string;
  breakId?: string;
  live?: boolean;
  spots?: number;
  spotsSold?: number;
  hits?: number;
  stage?: NameSlug2 | null;
}

export function GetGameEventSummaryResponseDataFromJSON(json: any): GetGameEventSummaryResponseData {
  return GetGameEventSummaryResponseDataFromJSONTyped(json, false);
}

export function GetGameEventSummaryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameEventSummaryResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'huntId': !exists(json, 'huntId') ? undefined : json['huntId'],
    'status': json['status'],
    'place': !exists(json, 'place') ? undefined : GetGameEventSummaryResponseDataOneOfPlaceFromJSON(json['place']),
    'coins': !exists(json, 'coins') ? undefined : json['coins'],
    'clues': !exists(json, 'clues') ? undefined : json['clues'],
    'players': !exists(json, 'players') ? undefined : json['players'],
    'finishers': !exists(json, 'finishers') ? undefined : json['finishers'],
    'winners': !exists(json, 'winners') ? undefined : ((json['winners'] as Array<any>).map(GetGameEventSummaryResponseDataOneOfWinnersFromJSON)),
    'rewards': !exists(json, 'rewards') ? undefined : ((json['rewards'] as Array<any>).map(GetGameEventSummaryResponseDataOneOfRewardsFromJSON)),
    'rules': !exists(json, 'rules') ? undefined : GetGameEventSummaryResponseDataOneOfRulesFromJSON(json['rules']),
    'buildLink': !exists(json, 'buildLink') ? undefined : json['buildLink'],
    'breakId': !exists(json, 'breakId') ? undefined : json['breakId'],
    'live': !exists(json, 'live') ? undefined : json['live'],
    'spots': !exists(json, 'spots') ? undefined : json['spots'],
    'spotsSold': !exists(json, 'spotsSold') ? undefined : json['spotsSold'],
    'hits': !exists(json, 'hits') ? undefined : json['hits'],
    'stage': !exists(json, 'stage') ? undefined : NameSlug2FromJSON(json['stage']),
  };
}

export function GetGameEventSummaryResponseDataToJSON(value?: GetGameEventSummaryResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'huntId': value.huntId,
    'status': value.status,
    'place': GetGameEventSummaryResponseDataOneOfPlaceToJSON(value.place),
    'coins': value.coins,
    'clues': value.clues,
    'players': value.players,
    'finishers': value.finishers,
    'winners': value.winners === undefined ? undefined : ((value.winners as Array<any>).map(GetGameEventSummaryResponseDataOneOfWinnersToJSON)),
    'rewards': value.rewards === undefined ? undefined : ((value.rewards as Array<any>).map(GetGameEventSummaryResponseDataOneOfRewardsToJSON)),
    'rules': GetGameEventSummaryResponseDataOneOfRulesToJSON(value.rules),
    'buildLink': value.buildLink,
    'breakId': value.breakId,
    'live': value.live,
    'spots': value.spots,
    'spotsSold': value.spotsSold,
    'hits': value.hits,
    'stage': NameSlug2ToJSON(value.stage),
  };
}

