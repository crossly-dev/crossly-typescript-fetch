import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTcaByOrderIdResponseSlippage {
  vsArrivalMidBps?: number | null;
  vsIntervalVwapBps?: number | null;
  intervalVwapCents?: number | null;
}

export function GetVaultMarketTcaByOrderIdResponseSlippageFromJSON(json: any): GetVaultMarketTcaByOrderIdResponseSlippage {
  return GetVaultMarketTcaByOrderIdResponseSlippageFromJSONTyped(json, false);
}

export function GetVaultMarketTcaByOrderIdResponseSlippageFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTcaByOrderIdResponseSlippage {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vsArrivalMidBps': !exists(json, 'vsArrivalMidBps') ? undefined : json['vsArrivalMidBps'],
    'vsIntervalVwapBps': !exists(json, 'vsIntervalVwapBps') ? undefined : json['vsIntervalVwapBps'],
    'intervalVwapCents': !exists(json, 'intervalVwapCents') ? undefined : json['intervalVwapCents'],
  };
}

export function GetVaultMarketTcaByOrderIdResponseSlippageToJSON(value?: GetVaultMarketTcaByOrderIdResponseSlippage | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vsArrivalMidBps': value.vsArrivalMidBps,
    'vsIntervalVwapBps': value.vsIntervalVwapBps,
    'intervalVwapCents': value.intervalVwapCents,
  };
}

