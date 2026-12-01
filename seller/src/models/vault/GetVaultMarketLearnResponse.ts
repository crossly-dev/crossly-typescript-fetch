import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketLearnResponseConcepts,
  GetVaultMarketLearnResponseConceptsFromJSON,
  GetVaultMarketLearnResponseConceptsFromJSONTyped,
  GetVaultMarketLearnResponseConceptsToJSON,
} from './GetVaultMarketLearnResponseConcepts.ts';
import {
  GetVaultMarketLearnResponsePins,
  GetVaultMarketLearnResponsePinsFromJSON,
  GetVaultMarketLearnResponsePinsFromJSONTyped,
  GetVaultMarketLearnResponsePinsToJSON,
} from './GetVaultMarketLearnResponsePins.ts';

export interface GetVaultMarketLearnResponse {
  concepts: Array<GetVaultMarketLearnResponseConcepts>;
  passed: number;
  total: number;
  pins: GetVaultMarketLearnResponsePins;
}

export function GetVaultMarketLearnResponseFromJSON(json: any): GetVaultMarketLearnResponse {
  return GetVaultMarketLearnResponseFromJSONTyped(json, false);
}

export function GetVaultMarketLearnResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLearnResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'concepts': ((json['concepts'] as Array<any>).map(GetVaultMarketLearnResponseConceptsFromJSON)),
    'passed': json['passed'],
    'total': json['total'],
    'pins': GetVaultMarketLearnResponsePinsFromJSON(json['pins']),
  };
}

export function GetVaultMarketLearnResponseToJSON(value?: GetVaultMarketLearnResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'concepts': ((value.concepts as Array<any>).map(GetVaultMarketLearnResponseConceptsToJSON)),
    'passed': value.passed,
    'total': value.total,
    'pins': GetVaultMarketLearnResponsePinsToJSON(value.pins),
  };
}

