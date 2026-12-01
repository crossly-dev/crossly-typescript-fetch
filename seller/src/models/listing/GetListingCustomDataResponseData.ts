import { exists, mapValues } from '../../runtime.ts';
import {
  GetListingCustomDataResponseDataChannels,
  GetListingCustomDataResponseDataChannelsFromJSON,
  GetListingCustomDataResponseDataChannelsFromJSONTyped,
  GetListingCustomDataResponseDataChannelsToJSON,
} from './GetListingCustomDataResponseDataChannels.ts';
import {
  ListCustomFieldsItem,
  ListCustomFieldsItemFromJSON,
  ListCustomFieldsItemFromJSONTyped,
  ListCustomFieldsItemToJSON,
} from '../custom/ListCustomFieldsItem.ts';

export interface GetListingCustomDataResponseData {
  listingId: string;
  values: { [key: string]: any; };
  fields: Array<ListCustomFieldsItem>;
  channels: Array<GetListingCustomDataResponseDataChannels>;
}

export function GetListingCustomDataResponseDataFromJSON(json: any): GetListingCustomDataResponseData {
  return GetListingCustomDataResponseDataFromJSONTyped(json, false);
}

export function GetListingCustomDataResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingCustomDataResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'values': json['values'],
    'fields': ((json['fields'] as Array<any>).map(ListCustomFieldsItemFromJSON)),
    'channels': ((json['channels'] as Array<any>).map(GetListingCustomDataResponseDataChannelsFromJSON)),
  };
}

export function GetListingCustomDataResponseDataToJSON(value?: GetListingCustomDataResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'values': value.values,
    'fields': ((value.fields as Array<any>).map(ListCustomFieldsItemToJSON)),
    'channels': ((value.channels as Array<any>).map(GetListingCustomDataResponseDataChannelsToJSON)),
  };
}

