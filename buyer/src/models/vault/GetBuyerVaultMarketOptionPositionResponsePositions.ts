import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketOptionPositionResponsePositionsContract,
  GetBuyerVaultMarketOptionPositionResponsePositionsContractFromJSON,
  GetBuyerVaultMarketOptionPositionResponsePositionsContractFromJSONTyped,
  GetBuyerVaultMarketOptionPositionResponsePositionsContractToJSON,
} from './GetBuyerVaultMarketOptionPositionResponsePositionsContract.ts';
import {
  GetBuyerVaultMarketOptionPositionResponsePositionsGreeks,
  GetBuyerVaultMarketOptionPositionResponsePositionsGreeksFromJSON,
  GetBuyerVaultMarketOptionPositionResponsePositionsGreeksFromJSONTyped,
  GetBuyerVaultMarketOptionPositionResponsePositionsGreeksToJSON,
} from './GetBuyerVaultMarketOptionPositionResponsePositionsGreeks.ts';

export interface GetBuyerVaultMarketOptionPositionResponsePositions {
  id: string;
  venue: GetBuyerVaultMarketOptionPositionResponsePositionsVenueEnum;
  status: string;
  contract: GetBuyerVaultMarketOptionPositionResponsePositionsContract;
  qtyMilli: number;
  avgPriceCents: number;
  markCents?: number | null;
  unrealizedCents?: number | null;
  realizedCents: number;
  settledCents?: number | null;
  settledToCents?: number | null;
  hedgeFlag?: string | null;
  greeks?: GetBuyerVaultMarketOptionPositionResponsePositionsGreeks | null;
  adlLights: number;
  openedAt: string;
}

export enum GetBuyerVaultMarketOptionPositionResponsePositionsVenueEnum {
  Self = 'self',
  Partner = 'partner'
}

export function GetBuyerVaultMarketOptionPositionResponsePositionsFromJSON(json: any): GetBuyerVaultMarketOptionPositionResponsePositions {
  return GetBuyerVaultMarketOptionPositionResponsePositionsFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionPositionResponsePositionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionPositionResponsePositions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'venue': json['venue'],
    'status': json['status'],
    'contract': GetBuyerVaultMarketOptionPositionResponsePositionsContractFromJSON(json['contract']),
    'qtyMilli': json['qtyMilli'],
    'avgPriceCents': json['avgPriceCents'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'unrealizedCents': !exists(json, 'unrealizedCents') ? undefined : json['unrealizedCents'],
    'realizedCents': json['realizedCents'],
    'settledCents': !exists(json, 'settledCents') ? undefined : json['settledCents'],
    'settledToCents': !exists(json, 'settledToCents') ? undefined : json['settledToCents'],
    'hedgeFlag': !exists(json, 'hedgeFlag') ? undefined : json['hedgeFlag'],
    'greeks': !exists(json, 'greeks') ? undefined : GetBuyerVaultMarketOptionPositionResponsePositionsGreeksFromJSON(json['greeks']),
    'adlLights': json['adlLights'],
    'openedAt': json['openedAt'],
  };
}

export function GetBuyerVaultMarketOptionPositionResponsePositionsToJSON(value?: GetBuyerVaultMarketOptionPositionResponsePositions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'venue': value.venue,
    'status': value.status,
    'contract': GetBuyerVaultMarketOptionPositionResponsePositionsContractToJSON(value.contract),
    'qtyMilli': value.qtyMilli,
    'avgPriceCents': value.avgPriceCents,
    'markCents': value.markCents,
    'unrealizedCents': value.unrealizedCents,
    'realizedCents': value.realizedCents,
    'settledCents': value.settledCents,
    'settledToCents': value.settledToCents,
    'hedgeFlag': value.hedgeFlag,
    'greeks': GetBuyerVaultMarketOptionPositionResponsePositionsGreeksToJSON(value.greeks),
    'adlLights': value.adlLights,
    'openedAt': value.openedAt,
  };
}

