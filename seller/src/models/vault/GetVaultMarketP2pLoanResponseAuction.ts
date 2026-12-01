import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketP2pLoanResponseAuction {
  payoffNowCents?: number | null;
  phase: GetVaultMarketP2pLoanResponseAuctionPhaseEnum;
  rateBps?: number | null;
  startAprBps?: number | null;
  ceilingBps: number;
  calledAt?: string | null;
  endsAt?: string | null;
  msLeft?: number | null;
}

export enum GetVaultMarketP2pLoanResponseAuctionPhaseEnum {
  None = 'none',
  Running = 'running',
  Ended = 'ended'
}

export function GetVaultMarketP2pLoanResponseAuctionFromJSON(json: any): GetVaultMarketP2pLoanResponseAuction {
  return GetVaultMarketP2pLoanResponseAuctionFromJSONTyped(json, false);
}

export function GetVaultMarketP2pLoanResponseAuctionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketP2pLoanResponseAuction {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'payoffNowCents': !exists(json, 'payoffNowCents') ? undefined : json['payoffNowCents'],
    'phase': json['phase'],
    'rateBps': !exists(json, 'rateBps') ? undefined : json['rateBps'],
    'startAprBps': !exists(json, 'startAprBps') ? undefined : json['startAprBps'],
    'ceilingBps': json['ceilingBps'],
    'calledAt': !exists(json, 'calledAt') ? undefined : json['calledAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'msLeft': !exists(json, 'msLeft') ? undefined : json['msLeft'],
  };
}

export function GetVaultMarketP2pLoanResponseAuctionToJSON(value?: GetVaultMarketP2pLoanResponseAuction | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'payoffNowCents': value.payoffNowCents,
    'phase': value.phase,
    'rateBps': value.rateBps,
    'startAprBps': value.startAprBps,
    'ceilingBps': value.ceilingBps,
    'calledAt': value.calledAt,
    'endsAt': value.endsAt,
    'msLeft': value.msLeft,
  };
}

