import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerResponse2Data,
  BuyerResponse2DataFromJSON,
  BuyerResponse2DataFromJSONTyped,
  BuyerResponse2DataToJSON,
} from './BuyerResponse2Data.ts';

export interface BuyerResponse2 {
  data: BuyerResponse2Data;
}

export function BuyerResponse2FromJSON(json: any): BuyerResponse2 {
  return BuyerResponse2FromJSONTyped(json, false);
}

export function BuyerResponse2FromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerResponse2 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': BuyerResponse2DataFromJSON(json['data']),
  };
}

export function BuyerResponse2ToJSON(value?: BuyerResponse2 | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': BuyerResponse2DataToJSON(value.data),
  };
}

