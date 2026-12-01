import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldGamePackageStatResponseDataDaily,
  GetWorldGamePackageStatResponseDataDailyFromJSON,
  GetWorldGamePackageStatResponseDataDailyFromJSONTyped,
  GetWorldGamePackageStatResponseDataDailyToJSON,
} from './GetWorldGamePackageStatResponseDataDaily.ts';
import {
  GetWorldGamePackageStatResponseDataTestImpressions,
  GetWorldGamePackageStatResponseDataTestImpressionsFromJSON,
  GetWorldGamePackageStatResponseDataTestImpressionsFromJSONTyped,
  GetWorldGamePackageStatResponseDataTestImpressionsToJSON,
} from './GetWorldGamePackageStatResponseDataTestImpressions.ts';
import {
  GetWorldGamePackageStatResponseDataTotals,
  GetWorldGamePackageStatResponseDataTotalsFromJSON,
  GetWorldGamePackageStatResponseDataTotalsFromJSONTyped,
  GetWorldGamePackageStatResponseDataTotalsToJSON,
} from './GetWorldGamePackageStatResponseDataTotals.ts';

export interface GetWorldGamePackageStatResponseData {
  days: number;
  totals: GetWorldGamePackageStatResponseDataTotals;
  playingNow: number;
  score: number;
  testImpressions?: GetWorldGamePackageStatResponseDataTestImpressions | null;
  daily: Array<GetWorldGamePackageStatResponseDataDaily>;
}

export function GetWorldGamePackageStatResponseDataFromJSON(json: any): GetWorldGamePackageStatResponseData {
  return GetWorldGamePackageStatResponseDataFromJSONTyped(json, false);
}

export function GetWorldGamePackageStatResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGamePackageStatResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'days': json['days'],
    'totals': GetWorldGamePackageStatResponseDataTotalsFromJSON(json['totals']),
    'playingNow': json['playingNow'],
    'score': json['score'],
    'testImpressions': !exists(json, 'testImpressions') ? undefined : GetWorldGamePackageStatResponseDataTestImpressionsFromJSON(json['testImpressions']),
    'daily': ((json['daily'] as Array<any>).map(GetWorldGamePackageStatResponseDataDailyFromJSON)),
  };
}

export function GetWorldGamePackageStatResponseDataToJSON(value?: GetWorldGamePackageStatResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'days': value.days,
    'totals': GetWorldGamePackageStatResponseDataTotalsToJSON(value.totals),
    'playingNow': value.playingNow,
    'score': value.score,
    'testImpressions': GetWorldGamePackageStatResponseDataTestImpressionsToJSON(value.testImpressions),
    'daily': ((value.daily as Array<any>).map(GetWorldGamePackageStatResponseDataDailyToJSON)),
  };
}

