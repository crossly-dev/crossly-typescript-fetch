import { exists } from '../../runtime.ts';
import { GetListingCustomDataResponseDataChannels, GetListingCustomDataResponseDataChannelsFromJSON, GetListingCustomDataResponseDataChannelsToJSON } from './GetListingCustomDataResponseDataChannels.ts';
import { UpdateListingCustomChannelResponseDataSale, UpdateListingCustomChannelResponseDataSaleFromJSON, UpdateListingCustomChannelResponseDataSaleToJSON } from './UpdateListingCustomChannelResponseDataSale.ts';
export interface UpdateListingCustomChannelResponseData {
	channel: GetListingCustomDataResponseDataChannels;
	sale?: UpdateListingCustomChannelResponseDataSale | null;
}
export function UpdateListingCustomChannelResponseDataFromJSON(json: any): UpdateListingCustomChannelResponseData {
	return UpdateListingCustomChannelResponseDataFromJSONTyped(json, false);
}
export function UpdateListingCustomChannelResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingCustomChannelResponseData {
	if (json == null) return json;
	return {
		'channel': GetListingCustomDataResponseDataChannelsFromJSON(json['channel']),
		'sale': !exists(json, 'sale') ? undefined : UpdateListingCustomChannelResponseDataSaleFromJSON(json['sale']),
	};
}
export function UpdateListingCustomChannelResponseDataToJSON(value?: UpdateListingCustomChannelResponseData | null): any {
	if (value == null) return value;
	return {
		'channel': GetListingCustomDataResponseDataChannelsToJSON(value.channel),
		'sale': UpdateListingCustomChannelResponseDataSaleToJSON(value.sale),
	};
}
