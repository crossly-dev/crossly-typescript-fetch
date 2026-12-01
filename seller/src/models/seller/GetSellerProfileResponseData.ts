import { exists } from '../../runtime.ts';
import { GetProfileResponseDataDraft, GetProfileResponseDataDraftFromJSON, GetProfileResponseDataDraftToJSON } from '../profile/GetProfileResponseDataDraft.ts';
import { GetSellerProfileResponseDataConnections, GetSellerProfileResponseDataConnectionsFromJSON, GetSellerProfileResponseDataConnectionsToJSON } from './GetSellerProfileResponseDataConnections.ts';
import { GetSellerProfileResponseDataInventory, GetSellerProfileResponseDataInventoryFromJSON, GetSellerProfileResponseDataInventoryToJSON } from './GetSellerProfileResponseDataInventory.ts';
import { GetSellerProfileResponseDataProfile, GetSellerProfileResponseDataProfileFromJSON, GetSellerProfileResponseDataProfileToJSON } from './GetSellerProfileResponseDataProfile.ts';
import { GetSellerProfileResponseDataResolved, GetSellerProfileResponseDataResolvedFromJSON, GetSellerProfileResponseDataResolvedToJSON } from './GetSellerProfileResponseDataResolved.ts';
import { GetSellerProfileResponseDataStores, GetSellerProfileResponseDataStoresFromJSON, GetSellerProfileResponseDataStoresToJSON } from './GetSellerProfileResponseDataStores.ts';
import { PageUrlImageUrl, PageUrlImageUrlFromJSON, PageUrlImageUrlToJSON } from '../common/PageUrlImageUrl.ts';
export interface GetSellerProfileResponseData {
	profile: GetSellerProfileResponseDataProfile;
	connections: Array<GetSellerProfileResponseDataConnections>;
	inventory?: Array<GetSellerProfileResponseDataInventory> | null;
	stores: Array<GetSellerProfileResponseDataStores>;
	document: GetProfileResponseDataDraft;
	resolved: GetSellerProfileResponseDataResolved;
	share: PageUrlImageUrl;
}
export function GetSellerProfileResponseDataFromJSON(json: any): GetSellerProfileResponseData {
	return GetSellerProfileResponseDataFromJSONTyped(json, false);
}
export function GetSellerProfileResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseData {
	if (json == null) return json;
	return {
		'profile': GetSellerProfileResponseDataProfileFromJSON(json['profile']),
		'connections': ((json['connections'] as Array<any>).map(GetSellerProfileResponseDataConnectionsFromJSON)),
		'inventory': !exists(json, 'inventory') ? undefined : (json['inventory'] === null ? null : (json['inventory'] as Array<any>).map(GetSellerProfileResponseDataInventoryFromJSON)),
		'stores': ((json['stores'] as Array<any>).map(GetSellerProfileResponseDataStoresFromJSON)),
		'document': GetProfileResponseDataDraftFromJSON(json['document']),
		'resolved': GetSellerProfileResponseDataResolvedFromJSON(json['resolved']),
		'share': PageUrlImageUrlFromJSON(json['share']),
	};
}
export function GetSellerProfileResponseDataToJSON(value?: GetSellerProfileResponseData | null): any {
	if (value == null) return value;
	return {
		'profile': GetSellerProfileResponseDataProfileToJSON(value.profile),
		'connections': ((value.connections as Array<any>).map(GetSellerProfileResponseDataConnectionsToJSON)),
		'inventory': value.inventory === undefined ? undefined : (value.inventory === null ? null : (value.inventory as Array<any>).map(GetSellerProfileResponseDataInventoryToJSON)),
		'stores': ((value.stores as Array<any>).map(GetSellerProfileResponseDataStoresToJSON)),
		'document': GetProfileResponseDataDraftToJSON(value.document),
		'resolved': GetSellerProfileResponseDataResolvedToJSON(value.resolved),
		'share': PageUrlImageUrlToJSON(value.share),
	};
}
