import { exists } from '../../runtime.ts';
import { CreateProductFeedRequestSettingsImages, CreateProductFeedRequestSettingsImagesFromJSON, CreateProductFeedRequestSettingsImagesToJSON } from './CreateProductFeedRequestSettingsImages.ts';
import { CreateProductFeedRequestSettingsRefresh, CreateProductFeedRequestSettingsRefreshFromJSON, CreateProductFeedRequestSettingsRefreshToJSON } from './CreateProductFeedRequestSettingsRefresh.ts';
import { CreateProductFeedRequestSettingsUtm, CreateProductFeedRequestSettingsUtmFromJSON, CreateProductFeedRequestSettingsUtmToJSON } from './CreateProductFeedRequestSettingsUtm.ts';
import { ListProductFeedsItemSettingsShipping, ListProductFeedsItemSettingsShippingFromJSON, ListProductFeedsItemSettingsShippingToJSON } from './ListProductFeedsItemSettingsShipping.ts';
export interface CreateProductFeedRequestSettings {
	fallbackBrand?: string | null;
	idPrefix?: string | null;
	fieldMap?: { [key: string]: any; };
	defaultGoogleCategory?: string | null;
	columns?: Array<string>;
	currency?: string | null;
	targetCountry?: string | null;
	language?: string | null;
	shipping?: Array<ListProductFeedsItemSettingsShipping>;
	images?: CreateProductFeedRequestSettingsImages;
	utm?: CreateProductFeedRequestSettingsUtm;
	refresh?: CreateProductFeedRequestSettingsRefresh;
	rotationGraceHours?: number;
}
export function CreateProductFeedRequestSettingsFromJSON(json: any): CreateProductFeedRequestSettings {
	return CreateProductFeedRequestSettingsFromJSONTyped(json, false);
}
export function CreateProductFeedRequestSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedRequestSettings {
	if (json == null) return json;
	return {
		'fallbackBrand': json['fallbackBrand'] ?? undefined,
		'idPrefix': json['idPrefix'] ?? undefined,
		'fieldMap': json['fieldMap'] ?? undefined,
		'defaultGoogleCategory': json['defaultGoogleCategory'] ?? undefined,
		'columns': json['columns'] ?? undefined,
		'currency': json['currency'] ?? undefined,
		'targetCountry': json['targetCountry'] ?? undefined,
		'language': json['language'] ?? undefined,
		'shipping': !exists(json, 'shipping') ? undefined : ((json['shipping'] as Array<any>).map(ListProductFeedsItemSettingsShippingFromJSON)),
		'images': !exists(json, 'images') ? undefined : CreateProductFeedRequestSettingsImagesFromJSON(json['images']),
		'utm': !exists(json, 'utm') ? undefined : CreateProductFeedRequestSettingsUtmFromJSON(json['utm']),
		'refresh': !exists(json, 'refresh') ? undefined : CreateProductFeedRequestSettingsRefreshFromJSON(json['refresh']),
		'rotationGraceHours': json['rotationGraceHours'] ?? undefined,
	};
}
export function CreateProductFeedRequestSettingsToJSON(value?: CreateProductFeedRequestSettings | null): any {
	if (value == null) return value;
	return {
		'fallbackBrand': value.fallbackBrand,
		'idPrefix': value.idPrefix,
		'fieldMap': value.fieldMap,
		'defaultGoogleCategory': value.defaultGoogleCategory,
		'columns': value.columns,
		'currency': value.currency,
		'targetCountry': value.targetCountry,
		'language': value.language,
		'shipping': value.shipping === undefined ? undefined : ((value.shipping as Array<any>).map(ListProductFeedsItemSettingsShippingToJSON)),
		'images': CreateProductFeedRequestSettingsImagesToJSON(value.images),
		'utm': CreateProductFeedRequestSettingsUtmToJSON(value.utm),
		'refresh': CreateProductFeedRequestSettingsRefreshToJSON(value.refresh),
		'rotationGraceHours': value.rotationGraceHours,
	};
}
