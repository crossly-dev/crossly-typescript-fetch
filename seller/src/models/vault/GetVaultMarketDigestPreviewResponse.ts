import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketDigestPreviewResponseFirstMarks,
  GetVaultMarketDigestPreviewResponseFirstMarksFromJSON,
  GetVaultMarketDigestPreviewResponseFirstMarksFromJSONTyped,
  GetVaultMarketDigestPreviewResponseFirstMarksToJSON,
} from './GetVaultMarketDigestPreviewResponseFirstMarks.ts';
import {
  GetVaultMarketDigestPreviewResponseLearn,
  GetVaultMarketDigestPreviewResponseLearnFromJSON,
  GetVaultMarketDigestPreviewResponseLearnFromJSONTyped,
  GetVaultMarketDigestPreviewResponseLearnToJSON,
} from './GetVaultMarketDigestPreviewResponseLearn.ts';
import {
  GetVaultMarketDigestPreviewResponseOffers,
  GetVaultMarketDigestPreviewResponseOffersFromJSON,
  GetVaultMarketDigestPreviewResponseOffersFromJSONTyped,
  GetVaultMarketDigestPreviewResponseOffersToJSON,
} from './GetVaultMarketDigestPreviewResponseOffers.ts';
import {
  GetVaultMarketDigestPreviewResponseValue,
  GetVaultMarketDigestPreviewResponseValueFromJSON,
  GetVaultMarketDigestPreviewResponseValueFromJSONTyped,
  GetVaultMarketDigestPreviewResponseValueToJSON,
} from './GetVaultMarketDigestPreviewResponseValue.ts';

export interface GetVaultMarketDigestPreviewResponse {
  lines: Array<string>;
  week: string;
  value: GetVaultMarketDigestPreviewResponseValue;
  offers: Array<GetVaultMarketDigestPreviewResponseOffers>;
  firstMarks: Array<GetVaultMarketDigestPreviewResponseFirstMarks>;
  learn: GetVaultMarketDigestPreviewResponseLearn;
}

export function GetVaultMarketDigestPreviewResponseFromJSON(json: any): GetVaultMarketDigestPreviewResponse {
  return GetVaultMarketDigestPreviewResponseFromJSONTyped(json, false);
}

export function GetVaultMarketDigestPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDigestPreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lines': json['lines'],
    'week': json['week'],
    'value': GetVaultMarketDigestPreviewResponseValueFromJSON(json['value']),
    'offers': ((json['offers'] as Array<any>).map(GetVaultMarketDigestPreviewResponseOffersFromJSON)),
    'firstMarks': ((json['firstMarks'] as Array<any>).map(GetVaultMarketDigestPreviewResponseFirstMarksFromJSON)),
    'learn': GetVaultMarketDigestPreviewResponseLearnFromJSON(json['learn']),
  };
}

export function GetVaultMarketDigestPreviewResponseToJSON(value?: GetVaultMarketDigestPreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lines': value.lines,
    'week': value.week,
    'value': GetVaultMarketDigestPreviewResponseValueToJSON(value.value),
    'offers': ((value.offers as Array<any>).map(GetVaultMarketDigestPreviewResponseOffersToJSON)),
    'firstMarks': ((value.firstMarks as Array<any>).map(GetVaultMarketDigestPreviewResponseFirstMarksToJSON)),
    'learn': GetVaultMarketDigestPreviewResponseLearnToJSON(value.learn),
  };
}

