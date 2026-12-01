import { exists, mapValues } from '../../runtime.ts';
import {
  GetActionLogFacetResponseActors,
  GetActionLogFacetResponseActorsFromJSON,
  GetActionLogFacetResponseActorsFromJSONTyped,
  GetActionLogFacetResponseActorsToJSON,
} from './GetActionLogFacetResponseActors.ts';
import {
  GetActionLogFacetResponseAreas,
  GetActionLogFacetResponseAreasFromJSON,
  GetActionLogFacetResponseAreasFromJSONTyped,
  GetActionLogFacetResponseAreasToJSON,
} from './GetActionLogFacetResponseAreas.ts';
import {
  GetActionLogFacetResponseOutcomes,
  GetActionLogFacetResponseOutcomesFromJSON,
  GetActionLogFacetResponseOutcomesFromJSONTyped,
  GetActionLogFacetResponseOutcomesToJSON,
} from './GetActionLogFacetResponseOutcomes.ts';
import {
  GetActionLogFacetResponsePlatformCounts,
  GetActionLogFacetResponsePlatformCountsFromJSON,
  GetActionLogFacetResponsePlatformCountsFromJSONTyped,
  GetActionLogFacetResponsePlatformCountsToJSON,
} from './GetActionLogFacetResponsePlatformCounts.ts';

export interface GetActionLogFacetResponse {
  /**
   * Kept for older clients: distinct values of the last 90 days.
   */
  platforms: Array<string>;
  actions: Array<string>;
  categories: Array<string>;
  /**
   * The grouped action filter: every seller area with its registry actions and their 90-day counts.
   */
  areas: Array<GetActionLogFacetResponseAreas>;
  /**
   * "Done by" (team accounts): actors of the last 90 days.
   */
  actors: Array<GetActionLogFacetResponseActors>;
  outcomes: Array<GetActionLogFacetResponseOutcomes>;
  platformCounts: Array<GetActionLogFacetResponsePlatformCounts>;
}

export function GetActionLogFacetResponseFromJSON(json: any): GetActionLogFacetResponse {
  return GetActionLogFacetResponseFromJSONTyped(json, false);
}

export function GetActionLogFacetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetActionLogFacetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platforms': json['platforms'],
    'actions': json['actions'],
    'categories': json['categories'],
    'areas': ((json['areas'] as Array<any>).map(GetActionLogFacetResponseAreasFromJSON)),
    'actors': ((json['actors'] as Array<any>).map(GetActionLogFacetResponseActorsFromJSON)),
    'outcomes': ((json['outcomes'] as Array<any>).map(GetActionLogFacetResponseOutcomesFromJSON)),
    'platformCounts': ((json['platformCounts'] as Array<any>).map(GetActionLogFacetResponsePlatformCountsFromJSON)),
  };
}

export function GetActionLogFacetResponseToJSON(value?: GetActionLogFacetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platforms': value.platforms,
    'actions': value.actions,
    'categories': value.categories,
    'areas': ((value.areas as Array<any>).map(GetActionLogFacetResponseAreasToJSON)),
    'actors': ((value.actors as Array<any>).map(GetActionLogFacetResponseActorsToJSON)),
    'outcomes': ((value.outcomes as Array<any>).map(GetActionLogFacetResponseOutcomesToJSON)),
    'platformCounts': ((value.platformCounts as Array<any>).map(GetActionLogFacetResponsePlatformCountsToJSON)),
  };
}

