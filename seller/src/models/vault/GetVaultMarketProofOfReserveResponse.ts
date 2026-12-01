import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketProofOfReserveResponseAnchoring,
  GetVaultMarketProofOfReserveResponseAnchoringFromJSON,
  GetVaultMarketProofOfReserveResponseAnchoringFromJSONTyped,
  GetVaultMarketProofOfReserveResponseAnchoringToJSON,
} from './GetVaultMarketProofOfReserveResponseAnchoring.ts';
import {
  GetVaultMarketProofOfReserveResponseHistory,
  GetVaultMarketProofOfReserveResponseHistoryFromJSON,
  GetVaultMarketProofOfReserveResponseHistoryFromJSONTyped,
  GetVaultMarketProofOfReserveResponseHistoryToJSON,
} from './GetVaultMarketProofOfReserveResponseHistory.ts';
import {
  GetVaultMarketProofOfReserveResponseLatest,
  GetVaultMarketProofOfReserveResponseLatestFromJSON,
  GetVaultMarketProofOfReserveResponseLatestFromJSONTyped,
  GetVaultMarketProofOfReserveResponseLatestToJSON,
} from './GetVaultMarketProofOfReserveResponseLatest.ts';
import {
  GetVaultMarketProofOfReserveResponseMethod,
  GetVaultMarketProofOfReserveResponseMethodFromJSON,
  GetVaultMarketProofOfReserveResponseMethodFromJSONTyped,
  GetVaultMarketProofOfReserveResponseMethodToJSON,
} from './GetVaultMarketProofOfReserveResponseMethod.ts';

export interface GetVaultMarketProofOfReserveResponse {
  latest?: GetVaultMarketProofOfReserveResponseLatest | null;
  history: Array<GetVaultMarketProofOfReserveResponseHistory>;
  anchoring: GetVaultMarketProofOfReserveResponseAnchoring;
  method: GetVaultMarketProofOfReserveResponseMethod;
}

export function GetVaultMarketProofOfReserveResponseFromJSON(json: any): GetVaultMarketProofOfReserveResponse {
  return GetVaultMarketProofOfReserveResponseFromJSONTyped(json, false);
}

export function GetVaultMarketProofOfReserveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProofOfReserveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'latest': !exists(json, 'latest') ? undefined : GetVaultMarketProofOfReserveResponseLatestFromJSON(json['latest']),
    'history': ((json['history'] as Array<any>).map(GetVaultMarketProofOfReserveResponseHistoryFromJSON)),
    'anchoring': GetVaultMarketProofOfReserveResponseAnchoringFromJSON(json['anchoring']),
    'method': GetVaultMarketProofOfReserveResponseMethodFromJSON(json['method']),
  };
}

export function GetVaultMarketProofOfReserveResponseToJSON(value?: GetVaultMarketProofOfReserveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'latest': GetVaultMarketProofOfReserveResponseLatestToJSON(value.latest),
    'history': ((value.history as Array<any>).map(GetVaultMarketProofOfReserveResponseHistoryToJSON)),
    'anchoring': GetVaultMarketProofOfReserveResponseAnchoringToJSON(value.anchoring),
    'method': GetVaultMarketProofOfReserveResponseMethodToJSON(value.method),
  };
}

