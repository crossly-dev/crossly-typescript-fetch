import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxRevenueSweepResponseDataBreakdown,
  CreateCbxRevenueSweepResponseDataBreakdownFromJSON,
  CreateCbxRevenueSweepResponseDataBreakdownFromJSONTyped,
  CreateCbxRevenueSweepResponseDataBreakdownToJSON,
} from './CreateCbxRevenueSweepResponseDataBreakdown.ts';

export interface CreateCbxRevenueSweepResponseData {
  swept: boolean;
  baseUnits: string;
  txSig?: string | null;
  reason?: string | null;
  breakdown?: CreateCbxRevenueSweepResponseDataBreakdown | null;
}

export function CreateCbxRevenueSweepResponseDataFromJSON(json: any): CreateCbxRevenueSweepResponseData {
  return CreateCbxRevenueSweepResponseDataFromJSONTyped(json, false);
}

export function CreateCbxRevenueSweepResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxRevenueSweepResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'swept': json['swept'],
    'baseUnits': json['baseUnits'],
    'txSig': !exists(json, 'txSig') ? undefined : json['txSig'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'breakdown': !exists(json, 'breakdown') ? undefined : CreateCbxRevenueSweepResponseDataBreakdownFromJSON(json['breakdown']),
  };
}

export function CreateCbxRevenueSweepResponseDataToJSON(value?: CreateCbxRevenueSweepResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'swept': value.swept,
    'baseUnits': value.baseUnits,
    'txSig': value.txSig,
    'reason': value.reason,
    'breakdown': CreateCbxRevenueSweepResponseDataBreakdownToJSON(value.breakdown),
  };
}

