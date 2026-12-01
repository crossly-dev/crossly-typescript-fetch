import { exists, mapValues } from '../../runtime.ts';
import {
  StorefrontResponse2Data,
  StorefrontResponse2DataFromJSON,
  StorefrontResponse2DataFromJSONTyped,
  StorefrontResponse2DataToJSON,
} from './StorefrontResponse2Data.ts';

export interface StorefrontResponse2 {
  data: StorefrontResponse2Data;
}

export function StorefrontResponse2FromJSON(json: any): StorefrontResponse2 {
  return StorefrontResponse2FromJSONTyped(json, false);
}

export function StorefrontResponse2FromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse2 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': StorefrontResponse2DataFromJSON(json['data']),
  };
}

export function StorefrontResponse2ToJSON(value?: StorefrontResponse2 | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': StorefrontResponse2DataToJSON(value.data),
  };
}

