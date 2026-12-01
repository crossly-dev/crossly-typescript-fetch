import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketTodMyClaimResponseClaims,
  GetVaultMarketTodMyClaimResponseClaimsFromJSON,
  GetVaultMarketTodMyClaimResponseClaimsFromJSONTyped,
  GetVaultMarketTodMyClaimResponseClaimsToJSON,
} from './GetVaultMarketTodMyClaimResponseClaims.ts';
import {
  GetVaultMarketTodMyClaimResponseGate,
  GetVaultMarketTodMyClaimResponseGateFromJSON,
  GetVaultMarketTodMyClaimResponseGateFromJSONTyped,
  GetVaultMarketTodMyClaimResponseGateToJSON,
} from './GetVaultMarketTodMyClaimResponseGate.ts';
import {
  ListNeighbourhoodsItemAnchor,
  ListNeighbourhoodsItemAnchorFromJSON,
  ListNeighbourhoodsItemAnchorFromJSONTyped,
  ListNeighbourhoodsItemAnchorToJSON,
} from '../common/ListNeighbourhoodsItemAnchor.ts';

export interface GetVaultMarketTodMyClaimResponse {
  gate: GetVaultMarketTodMyClaimResponseGate;
  docKinds: Array<ListNeighbourhoodsItemAnchor>;
  claims: Array<GetVaultMarketTodMyClaimResponseClaims>;
}

export function GetVaultMarketTodMyClaimResponseFromJSON(json: any): GetVaultMarketTodMyClaimResponse {
  return GetVaultMarketTodMyClaimResponseFromJSONTyped(json, false);
}

export function GetVaultMarketTodMyClaimResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTodMyClaimResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'gate': GetVaultMarketTodMyClaimResponseGateFromJSON(json['gate']),
    'docKinds': ((json['docKinds'] as Array<any>).map(ListNeighbourhoodsItemAnchorFromJSON)),
    'claims': ((json['claims'] as Array<any>).map(GetVaultMarketTodMyClaimResponseClaimsFromJSON)),
  };
}

export function GetVaultMarketTodMyClaimResponseToJSON(value?: GetVaultMarketTodMyClaimResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'gate': GetVaultMarketTodMyClaimResponseGateToJSON(value.gate),
    'docKinds': ((value.docKinds as Array<any>).map(ListNeighbourhoodsItemAnchorToJSON)),
    'claims': ((value.claims as Array<any>).map(GetVaultMarketTodMyClaimResponseClaimsToJSON)),
  };
}

