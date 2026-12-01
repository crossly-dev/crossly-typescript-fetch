import { exists } from '../../runtime.ts';
import { CreateListingBulkUpdatePreviewRequestUpdatesAcceptOffers, CreateListingBulkUpdatePreviewRequestUpdatesAcceptOffersFromJSON, CreateListingBulkUpdatePreviewRequestUpdatesAcceptOffersToJSON } from './CreateListingBulkUpdatePreviewRequestUpdatesAcceptOffers.ts';
import { CreateListingBulkUpdatePreviewRequestUpdatesBrand, CreateListingBulkUpdatePreviewRequestUpdatesBrandFromJSON, CreateListingBulkUpdatePreviewRequestUpdatesBrandToJSON } from './CreateListingBulkUpdatePreviewRequestUpdatesBrand.ts';
import { CreateListingBulkUpdatePreviewRequestUpdatesCategoryId, CreateListingBulkUpdatePreviewRequestUpdatesCategoryIdFromJSON, CreateListingBulkUpdatePreviewRequestUpdatesCategoryIdToJSON } from './CreateListingBulkUpdatePreviewRequestUpdatesCategoryId.ts';
import { CreateListingBulkUpdatePreviewRequestUpdatesCogs, CreateListingBulkUpdatePreviewRequestUpdatesCogsFromJSON, CreateListingBulkUpdatePreviewRequestUpdatesCogsToJSON } from './CreateListingBulkUpdatePreviewRequestUpdatesCogs.ts';
import { CreateListingBulkUpdatePreviewRequestUpdatesColors, CreateListingBulkUpdatePreviewRequestUpdatesColorsFromJSON, CreateListingBulkUpdatePreviewRequestUpdatesColorsToJSON } from './CreateListingBulkUpdatePreviewRequestUpdatesColors.ts';
import { CreateListingBulkUpdatePreviewRequestUpdatesCondition, CreateListingBulkUpdatePreviewRequestUpdatesConditionFromJSON, CreateListingBulkUpdatePreviewRequestUpdatesConditionToJSON } from './CreateListingBulkUpdatePreviewRequestUpdatesCondition.ts';
import { CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooter, CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooterFromJSON, CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooterToJSON } from './CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooter.ts';
import { CreateListingBulkUpdatePreviewRequestUpdatesOfferFloor, CreateListingBulkUpdatePreviewRequestUpdatesOfferFloorFromJSON, CreateListingBulkUpdatePreviewRequestUpdatesOfferFloorToJSON } from './CreateListingBulkUpdatePreviewRequestUpdatesOfferFloor.ts';
import { CreateListingBulkUpdatePreviewRequestUpdatesPackage, CreateListingBulkUpdatePreviewRequestUpdatesPackageFromJSON, CreateListingBulkUpdatePreviewRequestUpdatesPackageToJSON } from './CreateListingBulkUpdatePreviewRequestUpdatesPackage.ts';
import { CreateListingBulkUpdatePreviewRequestUpdatesPlatformPrice, CreateListingBulkUpdatePreviewRequestUpdatesPlatformPriceFromJSON, CreateListingBulkUpdatePreviewRequestUpdatesPlatformPriceToJSON } from './CreateListingBulkUpdatePreviewRequestUpdatesPlatformPrice.ts';
import { CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetId, CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetIdFromJSON, CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetIdToJSON } from './CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetId.ts';
import { CreateListingBulkUpdatePreviewRequestUpdatesPrice, CreateListingBulkUpdatePreviewRequestUpdatesPriceFromJSON, CreateListingBulkUpdatePreviewRequestUpdatesPriceToJSON } from './CreateListingBulkUpdatePreviewRequestUpdatesPrice.ts';
import { CreateListingBulkUpdatePreviewRequestUpdatesQuantity, CreateListingBulkUpdatePreviewRequestUpdatesQuantityFromJSON, CreateListingBulkUpdatePreviewRequestUpdatesQuantityToJSON } from './CreateListingBulkUpdatePreviewRequestUpdatesQuantity.ts';
import { CreateListingBulkUpdatePreviewRequestUpdatesSku, CreateListingBulkUpdatePreviewRequestUpdatesSkuFromJSON, CreateListingBulkUpdatePreviewRequestUpdatesSkuToJSON } from './CreateListingBulkUpdatePreviewRequestUpdatesSku.ts';
import { CreateListingBulkUpdatePreviewRequestUpdatesTags, CreateListingBulkUpdatePreviewRequestUpdatesTagsFromJSON, CreateListingBulkUpdatePreviewRequestUpdatesTagsToJSON } from './CreateListingBulkUpdatePreviewRequestUpdatesTags.ts';
import { CreateListingBulkUpdatePreviewRequestUpdatesTitle, CreateListingBulkUpdatePreviewRequestUpdatesTitleFromJSON, CreateListingBulkUpdatePreviewRequestUpdatesTitleToJSON } from './CreateListingBulkUpdatePreviewRequestUpdatesTitle.ts';
export interface CreateListingBulkUpdatePreviewRequestUpdates {
	title?: CreateListingBulkUpdatePreviewRequestUpdatesTitle;
	description?: CreateListingBulkUpdatePreviewRequestUpdatesTitle;
	price?: CreateListingBulkUpdatePreviewRequestUpdatesPrice;
	condition?: CreateListingBulkUpdatePreviewRequestUpdatesCondition;
	brand?: CreateListingBulkUpdatePreviewRequestUpdatesBrand;
	size?: CreateListingBulkUpdatePreviewRequestUpdatesBrand;
	colors?: CreateListingBulkUpdatePreviewRequestUpdatesColors;
	categoryId?: CreateListingBulkUpdatePreviewRequestUpdatesCategoryId;
	tags?: CreateListingBulkUpdatePreviewRequestUpdatesTags;
	quantity?: CreateListingBulkUpdatePreviewRequestUpdatesQuantity;
	cogs?: CreateListingBulkUpdatePreviewRequestUpdatesCogs;
	sku?: CreateListingBulkUpdatePreviewRequestUpdatesSku;
	policyPresetId?: CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetId;
	_package?: CreateListingBulkUpdatePreviewRequestUpdatesPackage;
	acceptOffers?: CreateListingBulkUpdatePreviewRequestUpdatesAcceptOffers;
	offerFloor?: CreateListingBulkUpdatePreviewRequestUpdatesOfferFloor;
	platformPrice?: CreateListingBulkUpdatePreviewRequestUpdatesPlatformPrice;
	descriptionFooter?: CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooter;
}
export function CreateListingBulkUpdatePreviewRequestUpdatesFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdates {
	return CreateListingBulkUpdatePreviewRequestUpdatesFromJSONTyped(json, false);
}
export function CreateListingBulkUpdatePreviewRequestUpdatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdates {
	if (json == null) return json;
	return {
		'title': !exists(json, 'title') ? undefined : CreateListingBulkUpdatePreviewRequestUpdatesTitleFromJSON(json['title']),
		'description': !exists(json, 'description') ? undefined : CreateListingBulkUpdatePreviewRequestUpdatesTitleFromJSON(json['description']),
		'price': !exists(json, 'price') ? undefined : CreateListingBulkUpdatePreviewRequestUpdatesPriceFromJSON(json['price']),
		'condition': !exists(json, 'condition') ? undefined : CreateListingBulkUpdatePreviewRequestUpdatesConditionFromJSON(json['condition']),
		'brand': !exists(json, 'brand') ? undefined : CreateListingBulkUpdatePreviewRequestUpdatesBrandFromJSON(json['brand']),
		'size': !exists(json, 'size') ? undefined : CreateListingBulkUpdatePreviewRequestUpdatesBrandFromJSON(json['size']),
		'colors': !exists(json, 'colors') ? undefined : CreateListingBulkUpdatePreviewRequestUpdatesColorsFromJSON(json['colors']),
		'categoryId': !exists(json, 'categoryId') ? undefined : CreateListingBulkUpdatePreviewRequestUpdatesCategoryIdFromJSON(json['categoryId']),
		'tags': !exists(json, 'tags') ? undefined : CreateListingBulkUpdatePreviewRequestUpdatesTagsFromJSON(json['tags']),
		'quantity': !exists(json, 'quantity') ? undefined : CreateListingBulkUpdatePreviewRequestUpdatesQuantityFromJSON(json['quantity']),
		'cogs': !exists(json, 'cogs') ? undefined : CreateListingBulkUpdatePreviewRequestUpdatesCogsFromJSON(json['cogs']),
		'sku': !exists(json, 'sku') ? undefined : CreateListingBulkUpdatePreviewRequestUpdatesSkuFromJSON(json['sku']),
		'policyPresetId': !exists(json, 'policyPresetId') ? undefined : CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetIdFromJSON(json['policyPresetId']),
		'_package': !exists(json, 'package') ? undefined : CreateListingBulkUpdatePreviewRequestUpdatesPackageFromJSON(json['package']),
		'acceptOffers': !exists(json, 'acceptOffers') ? undefined : CreateListingBulkUpdatePreviewRequestUpdatesAcceptOffersFromJSON(json['acceptOffers']),
		'offerFloor': !exists(json, 'offerFloor') ? undefined : CreateListingBulkUpdatePreviewRequestUpdatesOfferFloorFromJSON(json['offerFloor']),
		'platformPrice': !exists(json, 'platformPrice') ? undefined : CreateListingBulkUpdatePreviewRequestUpdatesPlatformPriceFromJSON(json['platformPrice']),
		'descriptionFooter': !exists(json, 'descriptionFooter') ? undefined : CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooterFromJSON(json['descriptionFooter']),
	};
}
export function CreateListingBulkUpdatePreviewRequestUpdatesToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdates | null): any {
	if (value == null) return value;
	return {
		'title': CreateListingBulkUpdatePreviewRequestUpdatesTitleToJSON(value.title),
		'description': CreateListingBulkUpdatePreviewRequestUpdatesTitleToJSON(value.description),
		'price': CreateListingBulkUpdatePreviewRequestUpdatesPriceToJSON(value.price),
		'condition': CreateListingBulkUpdatePreviewRequestUpdatesConditionToJSON(value.condition),
		'brand': CreateListingBulkUpdatePreviewRequestUpdatesBrandToJSON(value.brand),
		'size': CreateListingBulkUpdatePreviewRequestUpdatesBrandToJSON(value.size),
		'colors': CreateListingBulkUpdatePreviewRequestUpdatesColorsToJSON(value.colors),
		'categoryId': CreateListingBulkUpdatePreviewRequestUpdatesCategoryIdToJSON(value.categoryId),
		'tags': CreateListingBulkUpdatePreviewRequestUpdatesTagsToJSON(value.tags),
		'quantity': CreateListingBulkUpdatePreviewRequestUpdatesQuantityToJSON(value.quantity),
		'cogs': CreateListingBulkUpdatePreviewRequestUpdatesCogsToJSON(value.cogs),
		'sku': CreateListingBulkUpdatePreviewRequestUpdatesSkuToJSON(value.sku),
		'policyPresetId': CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetIdToJSON(value.policyPresetId),
		'package': CreateListingBulkUpdatePreviewRequestUpdatesPackageToJSON(value._package),
		'acceptOffers': CreateListingBulkUpdatePreviewRequestUpdatesAcceptOffersToJSON(value.acceptOffers),
		'offerFloor': CreateListingBulkUpdatePreviewRequestUpdatesOfferFloorToJSON(value.offerFloor),
		'platformPrice': CreateListingBulkUpdatePreviewRequestUpdatesPlatformPriceToJSON(value.platformPrice),
		'descriptionFooter': CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooterToJSON(value.descriptionFooter),
	};
}
