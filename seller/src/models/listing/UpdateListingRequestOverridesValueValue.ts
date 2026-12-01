import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateListingRequestOverridesValueValueAnyOf3,
  UpdateListingRequestOverridesValueValueAnyOf3FromJSON,
  UpdateListingRequestOverridesValueValueAnyOf3FromJSONTyped,
  UpdateListingRequestOverridesValueValueAnyOf3ToJSON,
} from './UpdateListingRequestOverridesValueValueAnyOf3.ts';

export interface UpdateListingRequestOverridesValueValue {
  ids: Array<string>;
}

export function UpdateListingRequestOverridesValueValueFromJSON(json: any): UpdateListingRequestOverridesValueValue {
  return UpdateListingRequestOverridesValueValueFromJSONTyped(json, false);
}

export function UpdateListingRequestOverridesValueValueFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingRequestOverridesValueValue {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ids': json['ids'],
  };
}

export function UpdateListingRequestOverridesValueValueToJSON(value?: UpdateListingRequestOverridesValueValue | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ids': value.ids,
  };
}

