import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketValuationStatementVerifyResponseSeal,
  GetVaultMarketValuationStatementVerifyResponseSealFromJSON,
  GetVaultMarketValuationStatementVerifyResponseSealFromJSONTyped,
  GetVaultMarketValuationStatementVerifyResponseSealToJSON,
} from './GetVaultMarketValuationStatementVerifyResponseSeal.ts';
import {
  GetVaultMarketValuationStatementVerifyResponseTotals,
  GetVaultMarketValuationStatementVerifyResponseTotalsFromJSON,
  GetVaultMarketValuationStatementVerifyResponseTotalsFromJSONTyped,
  GetVaultMarketValuationStatementVerifyResponseTotalsToJSON,
} from './GetVaultMarketValuationStatementVerifyResponseTotals.ts';

export interface GetVaultMarketValuationStatementVerifyResponse {
  id: string;
  purpose: GetVaultMarketValuationStatementVerifyResponsePurposeEnum;
  title: string;
  asOf: string;
  issuedAt: string;
  methodVersion: string;
  totals: GetVaultMarketValuationStatementVerifyResponseTotals;
  hash: string;
  hashMatches?: boolean | null;
  intact: boolean;
  seal: GetVaultMarketValuationStatementVerifyResponseSeal;
  verdict: GetVaultMarketValuationStatementVerifyResponseVerdictEnum;
  note: string;
}

export enum GetVaultMarketValuationStatementVerifyResponsePurposeEnum {
  Appraisal = 'appraisal',
  Insurance = 'insurance'
}/**
*/
export enum GetVaultMarketValuationStatementVerifyResponseVerdictEnum {
  Mismatch = 'mismatch',
  Altered = 'altered',
  Valid = 'valid'
}

export function GetVaultMarketValuationStatementVerifyResponseFromJSON(json: any): GetVaultMarketValuationStatementVerifyResponse {
  return GetVaultMarketValuationStatementVerifyResponseFromJSONTyped(json, false);
}

export function GetVaultMarketValuationStatementVerifyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketValuationStatementVerifyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'purpose': json['purpose'],
    'title': json['title'],
    'asOf': json['asOf'],
    'issuedAt': json['issuedAt'],
    'methodVersion': json['methodVersion'],
    'totals': GetVaultMarketValuationStatementVerifyResponseTotalsFromJSON(json['totals']),
    'hash': json['hash'],
    'hashMatches': !exists(json, 'hashMatches') ? undefined : json['hashMatches'],
    'intact': json['intact'],
    'seal': GetVaultMarketValuationStatementVerifyResponseSealFromJSON(json['seal']),
    'verdict': json['verdict'],
    'note': json['note'],
  };
}

export function GetVaultMarketValuationStatementVerifyResponseToJSON(value?: GetVaultMarketValuationStatementVerifyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'purpose': value.purpose,
    'title': value.title,
    'asOf': value.asOf,
    'issuedAt': value.issuedAt,
    'methodVersion': value.methodVersion,
    'totals': GetVaultMarketValuationStatementVerifyResponseTotalsToJSON(value.totals),
    'hash': value.hash,
    'hashMatches': value.hashMatches,
    'intact': value.intact,
    'seal': GetVaultMarketValuationStatementVerifyResponseSealToJSON(value.seal),
    'verdict': value.verdict,
    'note': value.note,
  };
}

