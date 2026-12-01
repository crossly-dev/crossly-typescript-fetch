import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketGradingSignalResponseCta,
  GetVaultMarketGradingSignalResponseCtaFromJSON,
  GetVaultMarketGradingSignalResponseCtaFromJSONTyped,
  GetVaultMarketGradingSignalResponseCtaToJSON,
} from './GetVaultMarketGradingSignalResponseCta.ts';
import {
  GetVaultMarketGradingSignalResponseGraded,
  GetVaultMarketGradingSignalResponseGradedFromJSON,
  GetVaultMarketGradingSignalResponseGradedFromJSONTyped,
  GetVaultMarketGradingSignalResponseGradedToJSON,
} from './GetVaultMarketGradingSignalResponseGraded.ts';
import {
  GetVaultMarketGradingSignalResponseGraders,
  GetVaultMarketGradingSignalResponseGradersFromJSON,
  GetVaultMarketGradingSignalResponseGradersFromJSONTyped,
  GetVaultMarketGradingSignalResponseGradersToJSON,
} from './GetVaultMarketGradingSignalResponseGraders.ts';

export interface GetVaultMarketGradingSignalResponse {
  bookKey: string;
  rawMarkCents?: number | null;
  rawMarkQuality: GetVaultMarketGradingSignalResponseRawMarkQualityEnum;
  graded: Array<GetVaultMarketGradingSignalResponseGraded>;
  graders: Array<GetVaultMarketGradingSignalResponseGraders>;
  worthIt: boolean;
  rawTier: GetVaultMarketGradingSignalResponseRawTierEnum;
  /**
   * Units of yours it pays to grade (none when no grade pays).
   */
  myUnits: Array<string>;
  myRawUnits: number;
  cta?: GetVaultMarketGradingSignalResponseCta | null;
}

export enum GetVaultMarketGradingSignalResponseRawMarkQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}/**
*/
export enum GetVaultMarketGradingSignalResponseRawTierEnum {
  Closed = 'closed',
  Standard = 'standard',
  Deep = 'deep',
  Thin = 'thin'
}

export function GetVaultMarketGradingSignalResponseFromJSON(json: any): GetVaultMarketGradingSignalResponse {
  return GetVaultMarketGradingSignalResponseFromJSONTyped(json, false);
}

export function GetVaultMarketGradingSignalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradingSignalResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'rawMarkCents': !exists(json, 'rawMarkCents') ? undefined : json['rawMarkCents'],
    'rawMarkQuality': json['rawMarkQuality'],
    'graded': ((json['graded'] as Array<any>).map(GetVaultMarketGradingSignalResponseGradedFromJSON)),
    'graders': ((json['graders'] as Array<any>).map(GetVaultMarketGradingSignalResponseGradersFromJSON)),
    'worthIt': json['worthIt'],
    'rawTier': json['rawTier'],
    'myUnits': json['myUnits'],
    'myRawUnits': json['myRawUnits'],
    'cta': !exists(json, 'cta') ? undefined : GetVaultMarketGradingSignalResponseCtaFromJSON(json['cta']),
  };
}

export function GetVaultMarketGradingSignalResponseToJSON(value?: GetVaultMarketGradingSignalResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'rawMarkCents': value.rawMarkCents,
    'rawMarkQuality': value.rawMarkQuality,
    'graded': ((value.graded as Array<any>).map(GetVaultMarketGradingSignalResponseGradedToJSON)),
    'graders': ((value.graders as Array<any>).map(GetVaultMarketGradingSignalResponseGradersToJSON)),
    'worthIt': value.worthIt,
    'rawTier': value.rawTier,
    'myUnits': value.myUnits,
    'myRawUnits': value.myRawUnits,
    'cta': GetVaultMarketGradingSignalResponseCtaToJSON(value.cta),
  };
}

