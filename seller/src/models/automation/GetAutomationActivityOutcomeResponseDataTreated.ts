import { exists, mapValues } from '../../runtime.ts';
import {
  GetAutomationActivityOutcomeResponseDataTreatedTotals,
  GetAutomationActivityOutcomeResponseDataTreatedTotalsFromJSON,
  GetAutomationActivityOutcomeResponseDataTreatedTotalsFromJSONTyped,
  GetAutomationActivityOutcomeResponseDataTreatedTotalsToJSON,
} from './GetAutomationActivityOutcomeResponseDataTreatedTotals.ts';

export interface GetAutomationActivityOutcomeResponseDataTreated {
  /**
   * Treated: shares / relists counted. Untreated: listings counted.
   */
  n: number;
  totals: GetAutomationActivityOutcomeResponseDataTreatedTotals;
  per: GetAutomationActivityOutcomeResponseDataTreatedTotals;
  listings: number;
}

export function GetAutomationActivityOutcomeResponseDataTreatedFromJSON(json: any): GetAutomationActivityOutcomeResponseDataTreated {
  return GetAutomationActivityOutcomeResponseDataTreatedFromJSONTyped(json, false);
}

export function GetAutomationActivityOutcomeResponseDataTreatedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationActivityOutcomeResponseDataTreated {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'n': json['n'],
    'totals': GetAutomationActivityOutcomeResponseDataTreatedTotalsFromJSON(json['totals']),
    'per': GetAutomationActivityOutcomeResponseDataTreatedTotalsFromJSON(json['per']),
    'listings': json['listings'],
  };
}

export function GetAutomationActivityOutcomeResponseDataTreatedToJSON(value?: GetAutomationActivityOutcomeResponseDataTreated | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'n': value.n,
    'totals': GetAutomationActivityOutcomeResponseDataTreatedTotalsToJSON(value.totals),
    'per': GetAutomationActivityOutcomeResponseDataTreatedTotalsToJSON(value.per),
    'listings': value.listings,
  };
}

