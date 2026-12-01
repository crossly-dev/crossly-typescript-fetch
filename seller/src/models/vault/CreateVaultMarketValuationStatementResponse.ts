import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketValuationStatementResponseAccount,
  CreateVaultMarketValuationStatementResponseAccountFromJSON,
  CreateVaultMarketValuationStatementResponseAccountFromJSONTyped,
  CreateVaultMarketValuationStatementResponseAccountToJSON,
} from './CreateVaultMarketValuationStatementResponseAccount.ts';
import {
  CreateVaultMarketValuationStatementResponseSeal,
  CreateVaultMarketValuationStatementResponseSealFromJSON,
  CreateVaultMarketValuationStatementResponseSealFromJSONTyped,
  CreateVaultMarketValuationStatementResponseSealToJSON,
} from './CreateVaultMarketValuationStatementResponseSeal.ts';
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

export interface CreateVaultMarketValuationStatementResponse {
  issued: boolean;
  hash: string;
  seal: CreateVaultMarketValuationStatementResponseSeal;
  kind: string;
  version: string;
  id?: string | null;
  purpose: CreateVaultMarketValuationStatementResponsePurposeEnum;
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

export enum CreateVaultMarketValuationStatementResponsePurposeEnum {
  Appraisal = 'appraisal',
  Insurance = 'insurance'
}

export function CreateVaultMarketValuationStatementResponseFromJSON(json: any): CreateVaultMarketValuationStatementResponse {
  return CreateVaultMarketValuationStatementResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketValuationStatementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketValuationStatementResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'issued': json['issued'],
    'hash': json['hash'],
    'seal': CreateVaultMarketValuationStatementResponseSealFromJSON(json['seal']),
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

export function CreateVaultMarketValuationStatementResponseToJSON(value?: CreateVaultMarketValuationStatementResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'issued': value.issued,
    'hash': value.hash,
    'seal': CreateVaultMarketValuationStatementResponseSealToJSON(value.seal),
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

