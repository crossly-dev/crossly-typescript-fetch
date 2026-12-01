import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketPredictionMarketResponseVenueMissing,
  GetBuyerVaultMarketPredictionMarketResponseVenueMissingFromJSON,
  GetBuyerVaultMarketPredictionMarketResponseVenueMissingFromJSONTyped,
  GetBuyerVaultMarketPredictionMarketResponseVenueMissingToJSON,
} from './GetBuyerVaultMarketPredictionMarketResponseVenueMissing.ts';

export interface GetBuyerVaultMarketPredictionMarketResponseVenue {
  mode: GetBuyerVaultMarketPredictionMarketResponseVenueModeEnum;
  live: boolean;
  venueName: string;
  bookRunBy: string;
  moneyAt: string;
  missing: GetBuyerVaultMarketPredictionMarketResponseVenueMissing;
  termsVersion?: string | null;
  practice: boolean;
}

export enum GetBuyerVaultMarketPredictionMarketResponseVenueModeEnum {
  Self = 'self',
  Partner = 'partner',
  Paper = 'paper'
}

export function GetBuyerVaultMarketPredictionMarketResponseVenueFromJSON(json: any): GetBuyerVaultMarketPredictionMarketResponseVenue {
  return GetBuyerVaultMarketPredictionMarketResponseVenueFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketPredictionMarketResponseVenueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketPredictionMarketResponseVenue {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'live': json['live'],
    'venueName': json['venueName'],
    'bookRunBy': json['bookRunBy'],
    'moneyAt': json['moneyAt'],
    'missing': GetBuyerVaultMarketPredictionMarketResponseVenueMissingFromJSON(json['missing']),
    'termsVersion': !exists(json, 'termsVersion') ? undefined : json['termsVersion'],
    'practice': json['practice'],
  };
}

export function GetBuyerVaultMarketPredictionMarketResponseVenueToJSON(value?: GetBuyerVaultMarketPredictionMarketResponseVenue | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'live': value.live,
    'venueName': value.venueName,
    'bookRunBy': value.bookRunBy,
    'moneyAt': value.moneyAt,
    'missing': GetBuyerVaultMarketPredictionMarketResponseVenueMissingToJSON(value.missing),
    'termsVersion': value.termsVersion,
    'practice': value.practice,
  };
}

