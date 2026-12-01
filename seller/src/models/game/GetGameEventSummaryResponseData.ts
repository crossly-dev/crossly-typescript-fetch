import { exists } from '../../runtime.ts';
import { GetGameEventSummaryResponseDataOneOfPlace, GetGameEventSummaryResponseDataOneOfPlaceFromJSON, GetGameEventSummaryResponseDataOneOfPlaceToJSON } from './GetGameEventSummaryResponseDataOneOfPlace.ts';
import { GetGameEventSummaryResponseDataOneOfRewards, GetGameEventSummaryResponseDataOneOfRewardsFromJSON, GetGameEventSummaryResponseDataOneOfRewardsToJSON } from './GetGameEventSummaryResponseDataOneOfRewards.ts';
import { GetGameEventSummaryResponseDataOneOfRules, GetGameEventSummaryResponseDataOneOfRulesFromJSON, GetGameEventSummaryResponseDataOneOfRulesToJSON } from './GetGameEventSummaryResponseDataOneOfRules.ts';
import { GetGameEventSummaryResponseDataOneOfWinners, GetGameEventSummaryResponseDataOneOfWinnersFromJSON, GetGameEventSummaryResponseDataOneOfWinnersToJSON } from './GetGameEventSummaryResponseDataOneOfWinners.ts';
import { NameSlug2, NameSlug2FromJSON, NameSlug2ToJSON } from '../common/NameSlug2.ts';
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
	/** The Worlds app link that opens the builder for this hunt. */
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
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'huntId': json['huntId'] ?? undefined,
		'status': json['status'],
		'place': !exists(json, 'place') ? undefined : GetGameEventSummaryResponseDataOneOfPlaceFromJSON(json['place']),
		'coins': json['coins'] ?? undefined,
		'clues': json['clues'] ?? undefined,
		'players': json['players'] ?? undefined,
		'finishers': json['finishers'] ?? undefined,
		'winners': !exists(json, 'winners') ? undefined : ((json['winners'] as Array<any>).map(GetGameEventSummaryResponseDataOneOfWinnersFromJSON)),
		'rewards': !exists(json, 'rewards') ? undefined : ((json['rewards'] as Array<any>).map(GetGameEventSummaryResponseDataOneOfRewardsFromJSON)),
		'rules': !exists(json, 'rules') ? undefined : GetGameEventSummaryResponseDataOneOfRulesFromJSON(json['rules']),
		'buildLink': json['buildLink'] ?? undefined,
		'breakId': json['breakId'] ?? undefined,
		'live': json['live'] ?? undefined,
		'spots': json['spots'] ?? undefined,
		'spotsSold': json['spotsSold'] ?? undefined,
		'hits': json['hits'] ?? undefined,
		'stage': !exists(json, 'stage') ? undefined : NameSlug2FromJSON(json['stage']),
	};
}
export function GetGameEventSummaryResponseDataToJSON(value?: GetGameEventSummaryResponseData | null): any {
	if (value == null) return value;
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
