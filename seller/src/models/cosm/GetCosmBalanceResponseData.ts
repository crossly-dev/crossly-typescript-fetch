import { exists, mapValues } from '../../runtime.ts';
import {
  GetCosmBalanceResponseDataTaper,
  GetCosmBalanceResponseDataTaperFromJSON,
  GetCosmBalanceResponseDataTaperFromJSONTyped,
  GetCosmBalanceResponseDataTaperToJSON,
} from './GetCosmBalanceResponseDataTaper.ts';

export interface GetCosmBalanceResponseData {
  subjectId: string;
  baseUnits: string;
  decimals: number;
  taper: GetCosmBalanceResponseDataTaper;
}

export function GetCosmBalanceResponseDataFromJSON(json: any): GetCosmBalanceResponseData {
  return GetCosmBalanceResponseDataFromJSONTyped(json, false);
}

export function GetCosmBalanceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmBalanceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'baseUnits': json['baseUnits'],
    'decimals': json['decimals'],
    'taper': GetCosmBalanceResponseDataTaperFromJSON(json['taper']),
  };
}

export function GetCosmBalanceResponseDataToJSON(value?: GetCosmBalanceResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subjectId': value.subjectId,
    'baseUnits': value.baseUnits,
    'decimals': value.decimals,
    'taper': GetCosmBalanceResponseDataTaperToJSON(value.taper),
  };
}

