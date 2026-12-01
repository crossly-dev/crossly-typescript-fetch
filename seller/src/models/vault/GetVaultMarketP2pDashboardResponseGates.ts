import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketGradeToVaultItemGatesGradingRuns,
  ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON,
  ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSONTyped,
  ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON,
} from './ListVaultMarketGradeToVaultItemGatesGradingRuns.ts';

export interface GetVaultMarketP2pDashboardResponseGates {
  custody: ListVaultMarketGradeToVaultItemGatesGradingRuns;
  lending: ListVaultMarketGradeToVaultItemGatesGradingRuns;
}

export function GetVaultMarketP2pDashboardResponseGatesFromJSON(json: any): GetVaultMarketP2pDashboardResponseGates {
  return GetVaultMarketP2pDashboardResponseGatesFromJSONTyped(json, false);
}

export function GetVaultMarketP2pDashboardResponseGatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketP2pDashboardResponseGates {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'custody': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['custody']),
    'lending': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['lending']),
  };
}

export function GetVaultMarketP2pDashboardResponseGatesToJSON(value?: GetVaultMarketP2pDashboardResponseGates | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'custody': ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value.custody),
    'lending': ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value.lending),
  };
}

