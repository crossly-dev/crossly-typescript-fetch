import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketValuationStatementResponseAccount,
  CreateVaultMarketValuationStatementResponseAccountFromJSON,
  CreateVaultMarketValuationStatementResponseAccountFromJSONTyped,
  CreateVaultMarketValuationStatementResponseAccountToJSON,
} from './CreateVaultMarketValuationStatementResponseAccount.ts';
import {
  CreateVaultMarketValuationStatementResponseShares,
  CreateVaultMarketValuationStatementResponseSharesFromJSON,
  CreateVaultMarketValuationStatementResponseSharesFromJSONTyped,
  CreateVaultMarketValuationStatementResponseSharesToJSON,
} from './CreateVaultMarketValuationStatementResponseShares.ts';
import {
  CreateVaultMarketValuationStatementResponseTotals,
  CreateVaultMarketValuationStatementResponseTotalsFromJSON,
  CreateVaultMarketValuationStatementResponseTotalsFromJSONTyped,
  CreateVaultMarketValuationStatementResponseTotalsToJSON,
} from './CreateVaultMarketValuationStatementResponseTotals.ts';
import {
  CreateVaultMarketValuationStatementResponseUnits,
  CreateVaultMarketValuationStatementResponseUnitsFromJSON,
  CreateVaultMarketValuationStatementResponseUnitsFromJSONTyped,
  CreateVaultMarketValuationStatementResponseUnitsToJSON,
} from './CreateVaultMarketValuationStatementResponseUnits.ts';
import {
  GetVaultMarketValuationStatementResponseSeal,
  GetVaultMarketValuationStatementResponseSealFromJSON,
  GetVaultMarketValuationStatementResponseSealFromJSONTyped,
  GetVaultMarketValuationStatementResponseSealToJSON,
} from './GetVaultMarketValuationStatementResponseSeal.ts';
import {
  GetVaultMarketValuationStatementResponseVerify,
  GetVaultMarketValuationStatementResponseVerifyFromJSON,
  GetVaultMarketValuationStatementResponseVerifyFromJSONTyped,
  GetVaultMarketValuationStatementResponseVerifyToJSON,
} from './GetVaultMarketValuationStatementResponseVerify.ts';

export interface GetVaultMarketValuationStatementResponse {
  issued: boolean;
  hash: string;
  seal: GetVaultMarketValuationStatementResponseSeal;
  verify: GetVaultMarketValuationStatementResponseVerify;
  kind: string;
  version: string;
  id?: string | null;
  purpose: GetVaultMarketValuationStatementResponsePurposeEnum;
  title: string;
  asOf: string;
  issuedAt: string;
  account: CreateVaultMarketValuationStatementResponseAccount;
  preparedFor?: string | null;
  policyRef?: string | null;
  units: Array<CreateVaultMarketValuationStatementResponseUnits>;
  totals: CreateVaultMarketValuationStatementResponseTotals;
  methodology: Array<string>;
  notes: Array<string>;
  verifyUrl?: string | null;
  venue: string;
  shares?: CreateVaultMarketValuationStatementResponseShares | null;
}

export enum GetVaultMarketValuationStatementResponsePurposeEnum {
  Appraisal = 'appraisal',
  Insurance = 'insurance'
}

export function GetVaultMarketValuationStatementResponseFromJSON(json: any): GetVaultMarketValuationStatementResponse {
  return GetVaultMarketValuationStatementResponseFromJSONTyped(json, false);
}

export function GetVaultMarketValuationStatementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketValuationStatementResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'issued': json['issued'],
    'hash': json['hash'],
    'seal': GetVaultMarketValuationStatementResponseSealFromJSON(json['seal']),
    'verify': GetVaultMarketValuationStatementResponseVerifyFromJSON(json['verify']),
    'kind': json['kind'],
    'version': json['version'],
    'id': !exists(json, 'id') ? undefined : json['id'],
    'purpose': json['purpose'],
    'title': json['title'],
    'asOf': json['asOf'],
    'issuedAt': json['issuedAt'],
    'account': CreateVaultMarketValuationStatementResponseAccountFromJSON(json['account']),
    'preparedFor': !exists(json, 'preparedFor') ? undefined : json['preparedFor'],
    'policyRef': !exists(json, 'policyRef') ? undefined : json['policyRef'],
    'units': ((json['units'] as Array<any>).map(CreateVaultMarketValuationStatementResponseUnitsFromJSON)),
    'totals': CreateVaultMarketValuationStatementResponseTotalsFromJSON(json['totals']),
    'methodology': json['methodology'],
    'notes': json['notes'],
    'verifyUrl': !exists(json, 'verifyUrl') ? undefined : json['verifyUrl'],
    'venue': json['venue'],
    'shares': !exists(json, 'shares') ? undefined : CreateVaultMarketValuationStatementResponseSharesFromJSON(json['shares']),
  };
}

export function GetVaultMarketValuationStatementResponseToJSON(value?: GetVaultMarketValuationStatementResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'issued': value.issued,
    'hash': value.hash,
    'seal': GetVaultMarketValuationStatementResponseSealToJSON(value.seal),
    'verify': GetVaultMarketValuationStatementResponseVerifyToJSON(value.verify),
    'kind': value.kind,
    'version': value.version,
    'id': value.id,
    'purpose': value.purpose,
    'title': value.title,
    'asOf': value.asOf,
    'issuedAt': value.issuedAt,
    'account': CreateVaultMarketValuationStatementResponseAccountToJSON(value.account),
    'preparedFor': value.preparedFor,
    'policyRef': value.policyRef,
    'units': ((value.units as Array<any>).map(CreateVaultMarketValuationStatementResponseUnitsToJSON)),
    'totals': CreateVaultMarketValuationStatementResponseTotalsToJSON(value.totals),
    'methodology': value.methodology,
    'notes': value.notes,
    'verifyUrl': value.verifyUrl,
    'venue': value.venue,
    'shares': CreateVaultMarketValuationStatementResponseSharesToJSON(value.shares),
  };
}

