import { exists, mapValues } from '../../runtime.ts';
import {
  GetListingCustomDataResponseDataChannels,
  GetListingCustomDataResponseDataChannelsFromJSON,
  GetListingCustomDataResponseDataChannelsFromJSONTyped,
  GetListingCustomDataResponseDataChannelsToJSON,
} from './GetListingCustomDataResponseDataChannels.ts';
import {
  UpdateListingCustomChannelResponseDataSale,
  UpdateListingCustomChannelResponseDataSaleFromJSON,
  UpdateListingCustomChannelResponseDataSaleFromJSONTyped,
  UpdateListingCustomChannelResponseDataSaleToJSON,
} from './UpdateListingCustomChannelResponseDataSale.ts';

export interface UpdateListingCustomChannelResponseData {
  channel: GetListingCustomDataResponseDataChannels;
  sale?: UpdateListingCustomChannelResponseDataSale | null;
}

export function UpdateListingCustomChannelResponseDataFromJSON(json: any): UpdateListingCustomChannelResponseData {
  return UpdateListingCustomChannelResponseDataFromJSONTyped(json, false);
}

export function UpdateListingCustomChannelResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingCustomChannelResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'channel': GetListingCustomDataResponseDataChannelsFromJSON(json['channel']),
    'sale': !exists(json, 'sale') ? undefined : UpdateListingCustomChannelResponseDataSaleFromJSON(json['sale']),
  };
}

export function UpdateListingCustomChannelResponseDataToJSON(value?: UpdateListingCustomChannelResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'channel': GetListingCustomDataResponseDataChannelsToJSON(value.channel),
    'sale': UpdateListingCustomChannelResponseDataSaleToJSON(value.sale),
  };
}

