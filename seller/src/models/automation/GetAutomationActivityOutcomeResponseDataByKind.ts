import { exists, mapValues } from '../../runtime.ts';
import {
  GetAutomationActivityOutcomeResponseDataTreatedTotals,
  GetAutomationActivityOutcomeResponseDataTreatedTotalsFromJSON,
  GetAutomationActivityOutcomeResponseDataTreatedTotalsFromJSONTyped,
  GetAutomationActivityOutcomeResponseDataTreatedTotalsToJSON,
} from './GetAutomationActivityOutcomeResponseDataTreatedTotals.ts';

export interface GetAutomationActivityOutcomeResponseDataByKind {
  kind: GetAutomationActivityOutcomeResponseDataByKindKindEnum;
  /**
   * Treated: shares / relists counted. Untreated: listings counted.
   */
  n: number;
  totals: GetAutomationActivityOutcomeResponseDataTreatedTotals;
  per: GetAutomationActivityOutcomeResponseDataTreatedTotals;
}

export enum GetAutomationActivityOutcomeResponseDataByKindKindEnum {
  Share = 'share',
  Relist = 'relist',
  Bump = 'bump'
}

export function GetAutomationActivityOutcomeResponseDataByKindFromJSON(json: any): GetAutomationActivityOutcomeResponseDataByKind {
  return GetAutomationActivityOutcomeResponseDataByKindFromJSONTyped(json, false);
}

export function GetAutomationActivityOutcomeResponseDataByKindFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationActivityOutcomeResponseDataByKind {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'n': json['n'],
    'totals': GetAutomationActivityOutcomeResponseDataTreatedTotalsFromJSON(json['totals']),
    'per': GetAutomationActivityOutcomeResponseDataTreatedTotalsFromJSON(json['per']),
  };
}

export function GetAutomationActivityOutcomeResponseDataByKindToJSON(value?: GetAutomationActivityOutcomeResponseDataByKind | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'n': value.n,
    'totals': GetAutomationActivityOutcomeResponseDataTreatedTotalsToJSON(value.totals),
    'per': GetAutomationActivityOutcomeResponseDataTreatedTotalsToJSON(value.per),
  };
}

