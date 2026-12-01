import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketOptionRiskResponseBetaWeighted,
  GetBuyerVaultMarketOptionRiskResponseBetaWeightedFromJSON,
  GetBuyerVaultMarketOptionRiskResponseBetaWeightedFromJSONTyped,
  GetBuyerVaultMarketOptionRiskResponseBetaWeightedToJSON,
} from './GetBuyerVaultMarketOptionRiskResponseBetaWeighted.ts';
import {
  GetBuyerVaultMarketOptionRiskResponseByUnderlying,
  GetBuyerVaultMarketOptionRiskResponseByUnderlyingFromJSON,
  GetBuyerVaultMarketOptionRiskResponseByUnderlyingFromJSONTyped,
  GetBuyerVaultMarketOptionRiskResponseByUnderlyingToJSON,
} from './GetBuyerVaultMarketOptionRiskResponseByUnderlying.ts';
import {
  GetBuyerVaultMarketOptionRiskResponseScenario,
  GetBuyerVaultMarketOptionRiskResponseScenarioFromJSON,
  GetBuyerVaultMarketOptionRiskResponseScenarioFromJSONTyped,
  GetBuyerVaultMarketOptionRiskResponseScenarioToJSON,
} from './GetBuyerVaultMarketOptionRiskResponseScenario.ts';
import {
  GetBuyerVaultMarketOptionRiskResponseTotal,
  GetBuyerVaultMarketOptionRiskResponseTotalFromJSON,
  GetBuyerVaultMarketOptionRiskResponseTotalFromJSONTyped,
  GetBuyerVaultMarketOptionRiskResponseTotalToJSON,
} from './GetBuyerVaultMarketOptionRiskResponseTotal.ts';

export interface GetBuyerVaultMarketOptionRiskResponse {
  book: string;
  positions: number;
  total: GetBuyerVaultMarketOptionRiskResponseTotal;
  byUnderlying: Array<GetBuyerVaultMarketOptionRiskResponseByUnderlying>;
  scenario: GetBuyerVaultMarketOptionRiskResponseScenario;
  betaWeighted?: GetBuyerVaultMarketOptionRiskResponseBetaWeighted | null;
  label: string;
}

export function GetBuyerVaultMarketOptionRiskResponseFromJSON(json: any): GetBuyerVaultMarketOptionRiskResponse {
  return GetBuyerVaultMarketOptionRiskResponseFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionRiskResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionRiskResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'book': json['book'],
    'positions': json['positions'],
    'total': GetBuyerVaultMarketOptionRiskResponseTotalFromJSON(json['total']),
    'byUnderlying': ((json['byUnderlying'] as Array<any>).map(GetBuyerVaultMarketOptionRiskResponseByUnderlyingFromJSON)),
    'scenario': GetBuyerVaultMarketOptionRiskResponseScenarioFromJSON(json['scenario']),
    'betaWeighted': !exists(json, 'betaWeighted') ? undefined : GetBuyerVaultMarketOptionRiskResponseBetaWeightedFromJSON(json['betaWeighted']),
    'label': json['label'],
  };
}

export function GetBuyerVaultMarketOptionRiskResponseToJSON(value?: GetBuyerVaultMarketOptionRiskResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'book': value.book,
    'positions': value.positions,
    'total': GetBuyerVaultMarketOptionRiskResponseTotalToJSON(value.total),
    'byUnderlying': ((value.byUnderlying as Array<any>).map(GetBuyerVaultMarketOptionRiskResponseByUnderlyingToJSON)),
    'scenario': GetBuyerVaultMarketOptionRiskResponseScenarioToJSON(value.scenario),
    'betaWeighted': GetBuyerVaultMarketOptionRiskResponseBetaWeightedToJSON(value.betaWeighted),
    'label': value.label,
  };
}

