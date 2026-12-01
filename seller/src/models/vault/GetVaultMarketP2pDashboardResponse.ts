import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketP2pDashboardResponseBorrowing,
  GetVaultMarketP2pDashboardResponseBorrowingFromJSON,
  GetVaultMarketP2pDashboardResponseBorrowingFromJSONTyped,
  GetVaultMarketP2pDashboardResponseBorrowingToJSON,
} from './GetVaultMarketP2pDashboardResponseBorrowing.ts';
import {
  GetVaultMarketP2pDashboardResponseGates,
  GetVaultMarketP2pDashboardResponseGatesFromJSON,
  GetVaultMarketP2pDashboardResponseGatesFromJSONTyped,
  GetVaultMarketP2pDashboardResponseGatesToJSON,
} from './GetVaultMarketP2pDashboardResponseGates.ts';
import {
  GetVaultMarketP2pDashboardResponseLending,
  GetVaultMarketP2pDashboardResponseLendingFromJSON,
  GetVaultMarketP2pDashboardResponseLendingFromJSONTyped,
  GetVaultMarketP2pDashboardResponseLendingToJSON,
} from './GetVaultMarketP2pDashboardResponseLending.ts';
import {
  GetVaultMarketP2pDashboardResponseOffers,
  GetVaultMarketP2pDashboardResponseOffersFromJSON,
  GetVaultMarketP2pDashboardResponseOffersFromJSONTyped,
  GetVaultMarketP2pDashboardResponseOffersToJSON,
} from './GetVaultMarketP2pDashboardResponseOffers.ts';
import {
  GetVaultMarketP2pDashboardResponseRules,
  GetVaultMarketP2pDashboardResponseRulesFromJSON,
  GetVaultMarketP2pDashboardResponseRulesFromJSONTyped,
  GetVaultMarketP2pDashboardResponseRulesToJSON,
} from './GetVaultMarketP2pDashboardResponseRules.ts';

export interface GetVaultMarketP2pDashboardResponse {
  gates: GetVaultMarketP2pDashboardResponseGates;
  termsVersion?: string | null;
  rules: GetVaultMarketP2pDashboardResponseRules;
  borrowing: GetVaultMarketP2pDashboardResponseBorrowing;
  lending: GetVaultMarketP2pDashboardResponseLending;
  offers: GetVaultMarketP2pDashboardResponseOffers;
}

export function GetVaultMarketP2pDashboardResponseFromJSON(json: any): GetVaultMarketP2pDashboardResponse {
  return GetVaultMarketP2pDashboardResponseFromJSONTyped(json, false);
}

export function GetVaultMarketP2pDashboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketP2pDashboardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'gates': GetVaultMarketP2pDashboardResponseGatesFromJSON(json['gates']),
    'termsVersion': !exists(json, 'termsVersion') ? undefined : json['termsVersion'],
    'rules': GetVaultMarketP2pDashboardResponseRulesFromJSON(json['rules']),
    'borrowing': GetVaultMarketP2pDashboardResponseBorrowingFromJSON(json['borrowing']),
    'lending': GetVaultMarketP2pDashboardResponseLendingFromJSON(json['lending']),
    'offers': GetVaultMarketP2pDashboardResponseOffersFromJSON(json['offers']),
  };
}

export function GetVaultMarketP2pDashboardResponseToJSON(value?: GetVaultMarketP2pDashboardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'gates': GetVaultMarketP2pDashboardResponseGatesToJSON(value.gates),
    'termsVersion': value.termsVersion,
    'rules': GetVaultMarketP2pDashboardResponseRulesToJSON(value.rules),
    'borrowing': GetVaultMarketP2pDashboardResponseBorrowingToJSON(value.borrowing),
    'lending': GetVaultMarketP2pDashboardResponseLendingToJSON(value.lending),
    'offers': GetVaultMarketP2pDashboardResponseOffersToJSON(value.offers),
  };
}

