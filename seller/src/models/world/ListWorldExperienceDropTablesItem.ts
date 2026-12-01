import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceDropTablesItemOdds,
  ListWorldExperienceDropTablesItemOddsFromJSON,
  ListWorldExperienceDropTablesItemOddsFromJSONTyped,
  ListWorldExperienceDropTablesItemOddsToJSON,
} from './ListWorldExperienceDropTablesItemOdds.ts';
import {
  ListWorldExperienceDropTablesItemSimulation,
  ListWorldExperienceDropTablesItemSimulationFromJSON,
  ListWorldExperienceDropTablesItemSimulationFromJSONTyped,
  ListWorldExperienceDropTablesItemSimulationToJSON,
} from './ListWorldExperienceDropTablesItemSimulation.ts';

export interface ListWorldExperienceDropTablesItem {
  id: string;
  experienceId: string;
  name: string;
  tableHash: string;
  reviewState: string;
  reviewNote?: string | null;
  odds: Array<ListWorldExperienceDropTablesItemOdds>;
  simulation: ListWorldExperienceDropTablesItemSimulation;
  createdAt: string;
}

export function ListWorldExperienceDropTablesItemFromJSON(json: any): ListWorldExperienceDropTablesItem {
  return ListWorldExperienceDropTablesItemFromJSONTyped(json, false);
}

export function ListWorldExperienceDropTablesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceDropTablesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'experienceId': json['experienceId'],
    'name': json['name'],
    'tableHash': json['tableHash'],
    'reviewState': json['reviewState'],
    'reviewNote': !exists(json, 'reviewNote') ? undefined : json['reviewNote'],
    'odds': ((json['odds'] as Array<any>).map(ListWorldExperienceDropTablesItemOddsFromJSON)),
    'simulation': ListWorldExperienceDropTablesItemSimulationFromJSON(json['simulation']),
    'createdAt': json['createdAt'],
  };
}

export function ListWorldExperienceDropTablesItemToJSON(value?: ListWorldExperienceDropTablesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'experienceId': value.experienceId,
    'name': value.name,
    'tableHash': value.tableHash,
    'reviewState': value.reviewState,
    'reviewNote': value.reviewNote,
    'odds': ((value.odds as Array<any>).map(ListWorldExperienceDropTablesItemOddsToJSON)),
    'simulation': ListWorldExperienceDropTablesItemSimulationToJSON(value.simulation),
    'createdAt': value.createdAt,
  };
}

