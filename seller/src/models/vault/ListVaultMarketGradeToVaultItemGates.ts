import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketGradeToVaultItemGatesGradingRuns,
  ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON,
  ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSONTyped,
  ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON,
} from './ListVaultMarketGradeToVaultItemGatesGradingRuns.ts';

export interface ListVaultMarketGradeToVaultItemGates {
  gradingRuns: ListVaultMarketGradeToVaultItemGatesGradingRuns;
}

export function ListVaultMarketGradeToVaultItemGatesFromJSON(json: any): ListVaultMarketGradeToVaultItemGates {
  return ListVaultMarketGradeToVaultItemGatesFromJSONTyped(json, false);
}

export function ListVaultMarketGradeToVaultItemGatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradeToVaultItemGates {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'gradingRuns': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['gradingRuns']),
  };
}

export function ListVaultMarketGradeToVaultItemGatesToJSON(value?: ListVaultMarketGradeToVaultItemGates | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'gradingRuns': ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value.gradingRuns),
  };
}

