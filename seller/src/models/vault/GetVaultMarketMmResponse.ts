import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketMmLpResponse,
  CreateVaultMarketMmLpResponseFromJSON,
  CreateVaultMarketMmLpResponseFromJSONTyped,
  CreateVaultMarketMmLpResponseToJSON,
} from './CreateVaultMarketMmLpResponse.ts';
import {
  GetVaultMarketMmResponseObligations,
  GetVaultMarketMmResponseObligationsFromJSON,
  GetVaultMarketMmResponseObligationsFromJSONTyped,
  GetVaultMarketMmResponseObligationsToJSON,
} from './GetVaultMarketMmResponseObligations.ts';
import {
  GetVaultMarketMmResponseRebates,
  GetVaultMarketMmResponseRebatesFromJSON,
  GetVaultMarketMmResponseRebatesFromJSONTyped,
  GetVaultMarketMmResponseRebatesToJSON,
} from './GetVaultMarketMmResponseRebates.ts';
import {
  GetVaultMarketMmResponseRules,
  GetVaultMarketMmResponseRulesFromJSON,
  GetVaultMarketMmResponseRulesFromJSONTyped,
  GetVaultMarketMmResponseRulesToJSON,
} from './GetVaultMarketMmResponseRules.ts';

export interface GetVaultMarketMmResponse {
  programs: Array<CreateVaultMarketMmLpResponse>;
  obligations: Array<GetVaultMarketMmResponseObligations>;
  rebates: Array<GetVaultMarketMmResponseRebates>;
  rules: GetVaultMarketMmResponseRules;
}

export function GetVaultMarketMmResponseFromJSON(json: any): GetVaultMarketMmResponse {
  return GetVaultMarketMmResponseFromJSONTyped(json, false);
}

export function GetVaultMarketMmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMmResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'programs': ((json['programs'] as Array<any>).map(CreateVaultMarketMmLpResponseFromJSON)),
    'obligations': ((json['obligations'] as Array<any>).map(GetVaultMarketMmResponseObligationsFromJSON)),
    'rebates': ((json['rebates'] as Array<any>).map(GetVaultMarketMmResponseRebatesFromJSON)),
    'rules': GetVaultMarketMmResponseRulesFromJSON(json['rules']),
  };
}

export function GetVaultMarketMmResponseToJSON(value?: GetVaultMarketMmResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'programs': ((value.programs as Array<any>).map(CreateVaultMarketMmLpResponseToJSON)),
    'obligations': ((value.obligations as Array<any>).map(GetVaultMarketMmResponseObligationsToJSON)),
    'rebates': ((value.rebates as Array<any>).map(GetVaultMarketMmResponseRebatesToJSON)),
    'rules': GetVaultMarketMmResponseRulesToJSON(value.rules),
  };
}

