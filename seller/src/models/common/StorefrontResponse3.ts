import { exists, mapValues } from '../../runtime.ts';
import {
  StorefrontResponse3Data,
  StorefrontResponse3DataFromJSON,
  StorefrontResponse3DataFromJSONTyped,
  StorefrontResponse3DataToJSON,
} from './StorefrontResponse3Data.ts';

export interface StorefrontResponse3 {
  data: StorefrontResponse3Data;
}

export function StorefrontResponse3FromJSON(json: any): StorefrontResponse3 {
  return StorefrontResponse3FromJSONTyped(json, false);
}

export function StorefrontResponse3FromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse3 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': StorefrontResponse3DataFromJSON(json['data']),
  };
}

export function StorefrontResponse3ToJSON(value?: StorefrontResponse3 | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': StorefrontResponse3DataToJSON(value.data),
  };
}

