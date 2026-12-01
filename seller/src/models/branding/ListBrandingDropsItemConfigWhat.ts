import { exists } from '../../runtime.ts';
import { ListBrandingDropsItemConfigWhatBundle, ListBrandingDropsItemConfigWhatBundleFromJSON, ListBrandingDropsItemConfigWhatBundleToJSON } from './ListBrandingDropsItemConfigWhatBundle.ts';
import { ListBrandingDropsItemConfigWhatKindsItem, ListBrandingDropsItemConfigWhatKindsItemFromJSON, ListBrandingDropsItemConfigWhatKindsItemToJSON } from './ListBrandingDropsItemConfigWhatKindsItem.ts';
import { ListBrandingDropsItemConfigWhatMysteryBox, ListBrandingDropsItemConfigWhatMysteryBoxFromJSON, ListBrandingDropsItemConfigWhatMysteryBoxToJSON } from './ListBrandingDropsItemConfigWhatMysteryBox.ts';
import { ListBrandingDropsItemConfigWhatNftTwin, ListBrandingDropsItemConfigWhatNftTwinFromJSON, ListBrandingDropsItemConfigWhatNftTwinToJSON } from './ListBrandingDropsItemConfigWhatNftTwin.ts';
export interface ListBrandingDropsItemConfigWhat {
	kinds: Array<ListBrandingDropsItemConfigWhatKindsItem>;
	listingIds: Array<string>;
	variantIds: Array<string>;
	bundle?: ListBrandingDropsItemConfigWhatBundle | null;
	mysteryBox?: ListBrandingDropsItemConfigWhatMysteryBox | null;
	nftTwin?: ListBrandingDropsItemConfigWhatNftTwin | null;
}
export function ListBrandingDropsItemConfigWhatFromJSON(json: any): ListBrandingDropsItemConfigWhat {
	return ListBrandingDropsItemConfigWhatFromJSONTyped(json, false);
}
export function ListBrandingDropsItemConfigWhatFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigWhat {
	if (json == null) return json;
	return {
		'kinds': ((json['kinds'] as Array<any>).map(ListBrandingDropsItemConfigWhatKindsItemFromJSON)),
		'listingIds': json['listingIds'],
		'variantIds': json['variantIds'],
		'bundle': !exists(json, 'bundle') ? undefined : ListBrandingDropsItemConfigWhatBundleFromJSON(json['bundle']),
		'mysteryBox': !exists(json, 'mysteryBox') ? undefined : ListBrandingDropsItemConfigWhatMysteryBoxFromJSON(json['mysteryBox']),
		'nftTwin': !exists(json, 'nftTwin') ? undefined : ListBrandingDropsItemConfigWhatNftTwinFromJSON(json['nftTwin']),
	};
}
export function ListBrandingDropsItemConfigWhatToJSON(value?: ListBrandingDropsItemConfigWhat | null): any {
	if (value == null) return value;
	return {
		'kinds': ((value.kinds as Array<any>).map(ListBrandingDropsItemConfigWhatKindsItemToJSON)),
		'listingIds': value.listingIds,
		'variantIds': value.variantIds,
		'bundle': ListBrandingDropsItemConfigWhatBundleToJSON(value.bundle),
		'mysteryBox': ListBrandingDropsItemConfigWhatMysteryBoxToJSON(value.mysteryBox),
		'nftTwin': ListBrandingDropsItemConfigWhatNftTwinToJSON(value.nftTwin),
	};
}
