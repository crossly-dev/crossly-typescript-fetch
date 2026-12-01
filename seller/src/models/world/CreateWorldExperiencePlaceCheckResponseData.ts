import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceCheckResponseDataBudgets,
  CreateWorldExperiencePlaceCheckResponseDataBudgetsFromJSON,
  CreateWorldExperiencePlaceCheckResponseDataBudgetsFromJSONTyped,
  CreateWorldExperiencePlaceCheckResponseDataBudgetsToJSON,
} from './CreateWorldExperiencePlaceCheckResponseDataBudgets.ts';
import {
  CreateWorldExperiencePlaceCheckResponseDataProblems,
  CreateWorldExperiencePlaceCheckResponseDataProblemsFromJSON,
  CreateWorldExperiencePlaceCheckResponseDataProblemsFromJSONTyped,
  CreateWorldExperiencePlaceCheckResponseDataProblemsToJSON,
} from './CreateWorldExperiencePlaceCheckResponseDataProblems.ts';

export interface CreateWorldExperiencePlaceCheckResponseData {
  scriptsFingerprint: string;
  /**
   * Shop objects present (the money review step applies).
   */
  sells: boolean;
  /**
   * The shop slugs bound to this seller's live listings (discovery/placements.ts records them per version).
   */
  listingIds: Array<string>;
  problems: Array<CreateWorldExperiencePlaceCheckResponseDataProblems>;
  blocking: number;
  warnings: number;
  budgets?: CreateWorldExperiencePlaceCheckResponseDataBudgets | null;
}

export function CreateWorldExperiencePlaceCheckResponseDataFromJSON(json: any): CreateWorldExperiencePlaceCheckResponseData {
  return CreateWorldExperiencePlaceCheckResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceCheckResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCheckResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'scriptsFingerprint': json['scriptsFingerprint'],
    'sells': json['sells'],
    'listingIds': json['listingIds'],
    'problems': ((json['problems'] as Array<any>).map(CreateWorldExperiencePlaceCheckResponseDataProblemsFromJSON)),
    'blocking': json['blocking'],
    'warnings': json['warnings'],
    'budgets': !exists(json, 'budgets') ? undefined : CreateWorldExperiencePlaceCheckResponseDataBudgetsFromJSON(json['budgets']),
  };
}

export function CreateWorldExperiencePlaceCheckResponseDataToJSON(value?: CreateWorldExperiencePlaceCheckResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'scriptsFingerprint': value.scriptsFingerprint,
    'sells': value.sells,
    'listingIds': value.listingIds,
    'problems': ((value.problems as Array<any>).map(CreateWorldExperiencePlaceCheckResponseDataProblemsToJSON)),
    'blocking': value.blocking,
    'warnings': value.warnings,
    'budgets': CreateWorldExperiencePlaceCheckResponseDataBudgetsToJSON(value.budgets),
  };
}

