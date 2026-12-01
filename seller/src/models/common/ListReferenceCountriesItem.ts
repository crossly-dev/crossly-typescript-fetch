import { exists, mapValues } from '../../runtime.ts';
import {
  CodeName,
  CodeNameFromJSON,
  CodeNameFromJSONTyped,
  CodeNameToJSON,
} from './CodeName.ts';

export interface ListReferenceCountriesItem {
  code: string;
  name: string;
  currency: string;
  regions: Array<string>;
  hasPostal: boolean;
  postalRequired: boolean;
  postalLabel: string;
  stateRequired: boolean;
  stateLabel: string;
  subdivisions?: Array<CodeName> | null;
  embargoed: boolean;
}

export function ListReferenceCountriesItemFromJSON(json: any): ListReferenceCountriesItem {
  return ListReferenceCountriesItemFromJSONTyped(json, false);
}

export function ListReferenceCountriesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListReferenceCountriesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'name': json['name'],
    'currency': json['currency'],
    'regions': json['regions'],
    'hasPostal': json['hasPostal'],
    'postalRequired': json['postalRequired'],
    'postalLabel': json['postalLabel'],
    'stateRequired': json['stateRequired'],
    'stateLabel': json['stateLabel'],
    'subdivisions': !exists(json, 'subdivisions') ? undefined : (json['subdivisions'] === null ? null : (json['subdivisions'] as Array<any>).map(CodeNameFromJSON)),
    'embargoed': json['embargoed'],
  };
}

export function ListReferenceCountriesItemToJSON(value?: ListReferenceCountriesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'name': value.name,
    'currency': value.currency,
    'regions': value.regions,
    'hasPostal': value.hasPostal,
    'postalRequired': value.postalRequired,
    'postalLabel': value.postalLabel,
    'stateRequired': value.stateRequired,
    'stateLabel': value.stateLabel,
    'subdivisions': value.subdivisions === undefined ? undefined : (value.subdivisions === null ? null : (value.subdivisions as Array<any>).map(CodeNameToJSON)),
    'embargoed': value.embargoed,
  };
}

