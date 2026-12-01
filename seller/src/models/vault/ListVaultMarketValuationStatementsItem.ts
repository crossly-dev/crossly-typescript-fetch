import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketValuationStatementsItem {
  id: string;
  purpose: ListVaultMarketValuationStatementsItemPurposeEnum;
  title: string;
  asOf: string;
  issuedAt: string;
  hash: string;
  units: number;
  markedUnits: number;
  totalCents: number;
  verifyUrl: string;
}

export enum ListVaultMarketValuationStatementsItemPurposeEnum {
  Appraisal = 'appraisal',
  Insurance = 'insurance'
}

export function ListVaultMarketValuationStatementsItemFromJSON(json: any): ListVaultMarketValuationStatementsItem {
  return ListVaultMarketValuationStatementsItemFromJSONTyped(json, false);
}

export function ListVaultMarketValuationStatementsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketValuationStatementsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'purpose': json['purpose'],
    'title': json['title'],
    'asOf': json['asOf'],
    'issuedAt': json['issuedAt'],
    'hash': json['hash'],
    'units': json['units'],
    'markedUnits': json['markedUnits'],
    'totalCents': json['totalCents'],
    'verifyUrl': json['verifyUrl'],
  };
}

export function ListVaultMarketValuationStatementsItemToJSON(value?: ListVaultMarketValuationStatementsItem | null): any {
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
    'hash': value.hash,
    'units': value.units,
    'markedUnits': value.markedUnits,
    'totalCents': value.totalCents,
    'verifyUrl': value.verifyUrl,
  };
}

