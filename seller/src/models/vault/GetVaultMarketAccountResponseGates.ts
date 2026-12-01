import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketGradeToVaultItemGatesGradingRuns,
  ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON,
  ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSONTyped,
  ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON,
} from './ListVaultMarketGradeToVaultItemGatesGradingRuns.ts';

export interface GetVaultMarketAccountResponseGates {
  shares: ListVaultMarketGradeToVaultItemGatesGradingRuns;
  custody: ListVaultMarketGradeToVaultItemGatesGradingRuns;
  lending: ListVaultMarketGradeToVaultItemGatesGradingRuns;
  leverage: ListVaultMarketGradeToVaultItemGatesGradingRuns;
  staking: ListVaultMarketGradeToVaultItemGatesGradingRuns;
  sharesPartner: ListVaultMarketGradeToVaultItemGatesGradingRuns;
  sharesSelf: ListVaultMarketGradeToVaultItemGatesGradingRuns;
  optionsRouting: ListVaultMarketGradeToVaultItemGatesGradingRuns;
  optionsVenue: ListVaultMarketGradeToVaultItemGatesGradingRuns;
  predictionPartner: ListVaultMarketGradeToVaultItemGatesGradingRuns;
  predictionSelf: ListVaultMarketGradeToVaultItemGatesGradingRuns;
}

export function GetVaultMarketAccountResponseGatesFromJSON(json: any): GetVaultMarketAccountResponseGates {
  return GetVaultMarketAccountResponseGatesFromJSONTyped(json, false);
}

export function GetVaultMarketAccountResponseGatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAccountResponseGates {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shares': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['shares']),
    'custody': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['custody']),
    'lending': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['lending']),
    'leverage': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['leverage']),
    'staking': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['staking']),
    'sharesPartner': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['shares_partner']),
    'sharesSelf': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['shares_self']),
    'optionsRouting': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['options_routing']),
    'optionsVenue': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['options_venue']),
    'predictionPartner': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['prediction_partner']),
    'predictionSelf': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['prediction_self']),
  };
}

export function GetVaultMarketAccountResponseGatesToJSON(value?: GetVaultMarketAccountResponseGates | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shares': ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value.shares),
    'custody': ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value.custody),
    'lending': ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value.lending),
    'leverage': ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value.leverage),
    'staking': ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value.staking),
    'shares_partner': ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value.sharesPartner),
    'shares_self': ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value.sharesSelf),
    'options_routing': ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value.optionsRouting),
    'options_venue': ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value.optionsVenue),
    'prediction_partner': ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value.predictionPartner),
    'prediction_self': ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value.predictionSelf),
  };
}

