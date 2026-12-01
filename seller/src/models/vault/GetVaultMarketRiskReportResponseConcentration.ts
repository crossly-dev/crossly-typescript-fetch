import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketRiskReportResponseConcentrationByGrader,
  GetVaultMarketRiskReportResponseConcentrationByGraderFromJSON,
  GetVaultMarketRiskReportResponseConcentrationByGraderFromJSONTyped,
  GetVaultMarketRiskReportResponseConcentrationByGraderToJSON,
} from './GetVaultMarketRiskReportResponseConcentrationByGrader.ts';
import {
  GetVaultMarketRiskReportResponseConcentrationByShelf,
  GetVaultMarketRiskReportResponseConcentrationByShelfFromJSON,
  GetVaultMarketRiskReportResponseConcentrationByShelfFromJSONTyped,
  GetVaultMarketRiskReportResponseConcentrationByShelfToJSON,
} from './GetVaultMarketRiskReportResponseConcentrationByShelf.ts';
import {
  GetVaultMarketRiskReportResponseConcentrationPerKey,
  GetVaultMarketRiskReportResponseConcentrationPerKeyFromJSON,
  GetVaultMarketRiskReportResponseConcentrationPerKeyFromJSONTyped,
  GetVaultMarketRiskReportResponseConcentrationPerKeyToJSON,
} from './GetVaultMarketRiskReportResponseConcentrationPerKey.ts';
import {
  GetVaultMarketRiskReportResponseConcentrationTop10,
  GetVaultMarketRiskReportResponseConcentrationTop10FromJSON,
  GetVaultMarketRiskReportResponseConcentrationTop10FromJSONTyped,
  GetVaultMarketRiskReportResponseConcentrationTop10ToJSON,
} from './GetVaultMarketRiskReportResponseConcentrationTop10.ts';

export interface GetVaultMarketRiskReportResponseConcentration {
  top10: Array<GetVaultMarketRiskReportResponseConcentrationTop10>;
  byShelf: Array<GetVaultMarketRiskReportResponseConcentrationByShelf>;
  totalCents: number;
  top10ShareBps: number;
  byGrader: Array<GetVaultMarketRiskReportResponseConcentrationByGrader>;
  byCategory: Array<GetVaultMarketRiskReportResponseConcentrationByGrader>;
  hhi: number;
  perKey: Array<GetVaultMarketRiskReportResponseConcentrationPerKey>;
}

export function GetVaultMarketRiskReportResponseConcentrationFromJSON(json: any): GetVaultMarketRiskReportResponseConcentration {
  return GetVaultMarketRiskReportResponseConcentrationFromJSONTyped(json, false);
}

export function GetVaultMarketRiskReportResponseConcentrationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseConcentration {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'top10': ((json['top10'] as Array<any>).map(GetVaultMarketRiskReportResponseConcentrationTop10FromJSON)),
    'byShelf': ((json['byShelf'] as Array<any>).map(GetVaultMarketRiskReportResponseConcentrationByShelfFromJSON)),
    'totalCents': json['totalCents'],
    'top10ShareBps': json['top10ShareBps'],
    'byGrader': ((json['byGrader'] as Array<any>).map(GetVaultMarketRiskReportResponseConcentrationByGraderFromJSON)),
    'byCategory': ((json['byCategory'] as Array<any>).map(GetVaultMarketRiskReportResponseConcentrationByGraderFromJSON)),
    'hhi': json['hhi'],
    'perKey': ((json['perKey'] as Array<any>).map(GetVaultMarketRiskReportResponseConcentrationPerKeyFromJSON)),
  };
}

export function GetVaultMarketRiskReportResponseConcentrationToJSON(value?: GetVaultMarketRiskReportResponseConcentration | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'top10': ((value.top10 as Array<any>).map(GetVaultMarketRiskReportResponseConcentrationTop10ToJSON)),
    'byShelf': ((value.byShelf as Array<any>).map(GetVaultMarketRiskReportResponseConcentrationByShelfToJSON)),
    'totalCents': value.totalCents,
    'top10ShareBps': value.top10ShareBps,
    'byGrader': ((value.byGrader as Array<any>).map(GetVaultMarketRiskReportResponseConcentrationByGraderToJSON)),
    'byCategory': ((value.byCategory as Array<any>).map(GetVaultMarketRiskReportResponseConcentrationByGraderToJSON)),
    'hhi': value.hhi,
    'perKey': ((value.perKey as Array<any>).map(GetVaultMarketRiskReportResponseConcentrationPerKeyToJSON)),
  };
}

