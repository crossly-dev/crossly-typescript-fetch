import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTcaByOrderIdResponseImplementationShortfall {
  executedBps?: number | null;
  opportunityBps?: number | null;
  totalBps?: number | null;
  endMarkCents?: number | null;
  note?: string | null;
}

export function GetVaultMarketTcaByOrderIdResponseImplementationShortfallFromJSON(json: any): GetVaultMarketTcaByOrderIdResponseImplementationShortfall {
  return GetVaultMarketTcaByOrderIdResponseImplementationShortfallFromJSONTyped(json, false);
}

export function GetVaultMarketTcaByOrderIdResponseImplementationShortfallFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTcaByOrderIdResponseImplementationShortfall {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'executedBps': !exists(json, 'executedBps') ? undefined : json['executedBps'],
    'opportunityBps': !exists(json, 'opportunityBps') ? undefined : json['opportunityBps'],
    'totalBps': !exists(json, 'totalBps') ? undefined : json['totalBps'],
    'endMarkCents': !exists(json, 'endMarkCents') ? undefined : json['endMarkCents'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function GetVaultMarketTcaByOrderIdResponseImplementationShortfallToJSON(value?: GetVaultMarketTcaByOrderIdResponseImplementationShortfall | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'executedBps': value.executedBps,
    'opportunityBps': value.opportunityBps,
    'totalBps': value.totalBps,
    'endMarkCents': value.endMarkCents,
    'note': value.note,
  };
}

