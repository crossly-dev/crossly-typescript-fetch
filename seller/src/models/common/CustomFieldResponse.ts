import { exists, mapValues } from '../../runtime.ts';
import {
  ListCustomFieldsItem,
  ListCustomFieldsItemFromJSON,
  ListCustomFieldsItemFromJSONTyped,
  ListCustomFieldsItemToJSON,
} from '../custom/ListCustomFieldsItem.ts';

export interface CustomFieldResponse {
  data: ListCustomFieldsItem;
}

export function CustomFieldResponseFromJSON(json: any): CustomFieldResponse {
  return CustomFieldResponseFromJSONTyped(json, false);
}

export function CustomFieldResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CustomFieldResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListCustomFieldsItemFromJSON(json['data']),
  };
}

export function CustomFieldResponseToJSON(value?: CustomFieldResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListCustomFieldsItemToJSON(value.data),
  };
}

