import { exists } from '../../runtime.ts';
import { GetSpatialStreetAdmissionResponseDataToDecide, GetSpatialStreetAdmissionResponseDataToDecideFromJSON, GetSpatialStreetAdmissionResponseDataToDecideToJSON } from '../spatial/GetSpatialStreetAdmissionResponseDataToDecide.ts';
import { GetWorldStreetOwnedResponseDataFund, GetWorldStreetOwnedResponseDataFundFromJSON, GetWorldStreetOwnedResponseDataFundToJSON } from './GetWorldStreetOwnedResponseDataFund.ts';
import { GetWorldStreetOwnedResponseDataTenantsItem, GetWorldStreetOwnedResponseDataTenantsItemFromJSON, GetWorldStreetOwnedResponseDataTenantsItemToJSON } from './GetWorldStreetOwnedResponseDataTenantsItem.ts';
import { GetWorldStreetOwnedResponseDataThemes, GetWorldStreetOwnedResponseDataThemesFromJSON, GetWorldStreetOwnedResponseDataThemesToJSON } from './GetWorldStreetOwnedResponseDataThemes.ts';
import { GetWorldStreetOwnedResponseDataUpkeep, GetWorldStreetOwnedResponseDataUpkeepFromJSON, GetWorldStreetOwnedResponseDataUpkeepToJSON } from './GetWorldStreetOwnedResponseDataUpkeep.ts';
import { IdName, IdNameFromJSON, IdNameToJSON } from '../common/IdName.ts';
import { ListSpatialStreetMineItem, ListSpatialStreetMineItemFromJSON, ListSpatialStreetMineItemToJSON } from '../spatial/ListSpatialStreetMineItem.ts';
import { ListWorldDecorStreetsItem, ListWorldDecorStreetsItemFromJSON, ListWorldDecorStreetsItemToJSON } from './ListWorldDecorStreetsItem.ts';
import { ListingIdPriceCents, ListingIdPriceCentsFromJSON, ListingIdPriceCentsToJSON } from '../common/ListingIdPriceCents.ts';
export interface GetWorldStreetOwnedResponseData {
	street: ListSpatialStreetMineItem;
	id: string;
	slug: string;
	name: string;
	store?: IdName | null;
	admission: string;
	theme?: GetWorldStreetOwnedResponseDataThemeEnum;
	themes: Array<GetWorldStreetOwnedResponseDataThemes>;
	tenants: Array<GetWorldStreetOwnedResponseDataTenantsItem>;
	applications: Array<GetSpatialStreetAdmissionResponseDataToDecide>;
	upkeep: GetWorldStreetOwnedResponseDataUpkeep;
	look: ListWorldDecorStreetsItem;
	fund: GetWorldStreetOwnedResponseDataFund;
	listing?: ListingIdPriceCents | null;
}
export enum GetWorldStreetOwnedResponseDataThemeEnum {
	SneakerRow = 'sneaker-row',
	CardDistrict = 'card-district',
	VintageAlley = 'vintage-alley',
	VinylLane = 'vinyl-lane'
}
export function GetWorldStreetOwnedResponseDataFromJSON(json: any): GetWorldStreetOwnedResponseData {
	return GetWorldStreetOwnedResponseDataFromJSONTyped(json, false);
}
export function GetWorldStreetOwnedResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStreetOwnedResponseData {
	if (json == null) return json;
	return {
		'street': ListSpatialStreetMineItemFromJSON(json['street']),
		'id': json['id'],
		'slug': json['slug'],
		'name': json['name'],
		'store': !exists(json, 'store') ? undefined : IdNameFromJSON(json['store']),
		'admission': json['admission'],
		'theme': json['theme'] ?? undefined,
		'themes': ((json['themes'] as Array<any>).map(GetWorldStreetOwnedResponseDataThemesFromJSON)),
		'tenants': ((json['tenants'] as Array<any>).map(GetWorldStreetOwnedResponseDataTenantsItemFromJSON)),
		'applications': ((json['applications'] as Array<any>).map(GetSpatialStreetAdmissionResponseDataToDecideFromJSON)),
		'upkeep': GetWorldStreetOwnedResponseDataUpkeepFromJSON(json['upkeep']),
		'look': ListWorldDecorStreetsItemFromJSON(json['look']),
		'fund': GetWorldStreetOwnedResponseDataFundFromJSON(json['fund']),
		'listing': !exists(json, 'listing') ? undefined : ListingIdPriceCentsFromJSON(json['listing']),
	};
}
export function GetWorldStreetOwnedResponseDataToJSON(value?: GetWorldStreetOwnedResponseData | null): any {
	if (value == null) return value;
	return {
		'street': ListSpatialStreetMineItemToJSON(value.street),
		'id': value.id,
		'slug': value.slug,
		'name': value.name,
		'store': IdNameToJSON(value.store),
		'admission': value.admission,
		'theme': value.theme,
		'themes': ((value.themes as Array<any>).map(GetWorldStreetOwnedResponseDataThemesToJSON)),
		'tenants': ((value.tenants as Array<any>).map(GetWorldStreetOwnedResponseDataTenantsItemToJSON)),
		'applications': ((value.applications as Array<any>).map(GetSpatialStreetAdmissionResponseDataToDecideToJSON)),
		'upkeep': GetWorldStreetOwnedResponseDataUpkeepToJSON(value.upkeep),
		'look': ListWorldDecorStreetsItemToJSON(value.look),
		'fund': GetWorldStreetOwnedResponseDataFundToJSON(value.fund),
		'listing': ListingIdPriceCentsToJSON(value.listing),
	};
}
