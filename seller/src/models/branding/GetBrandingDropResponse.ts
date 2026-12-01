import { exists, mapValues } from '../../runtime.ts';
import {
  ListBrandingDropsItem,
  ListBrandingDropsItemFromJSON,
  ListBrandingDropsItemFromJSONTyped,
  ListBrandingDropsItemToJSON,
} from './ListBrandingDropsItem.ts';

export interface GetBrandingDropResponse {
  data: ListBrandingDropsItem;
}

export function GetBrandingDropResponseFromJSON(json: any): GetBrandingDropResponse {
  return GetBrandingDropResponseFromJSONTyped(json, false);
}

export function GetBrandingDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingDropResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListBrandingDropsItemFromJSON(json['data']),
  };
}

export function GetBrandingDropResponseToJSON(value?: GetBrandingDropResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListBrandingDropsItemToJSON(value.data),
  };
}

