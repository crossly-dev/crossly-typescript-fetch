import { exists } from '../../runtime.ts';
import { CreateBrandingDropPublishResponseDataConfigAccess, CreateBrandingDropPublishResponseDataConfigAccessFromJSON, CreateBrandingDropPublishResponseDataConfigAccessToJSON } from './CreateBrandingDropPublishResponseDataConfigAccess.ts';
import { CreateBrandingDropPublishResponseDataConfigFormat, CreateBrandingDropPublishResponseDataConfigFormatFromJSON, CreateBrandingDropPublishResponseDataConfigFormatToJSON } from './CreateBrandingDropPublishResponseDataConfigFormat.ts';
import { CreateBrandingDropPublishResponseDataConfigFulfilment, CreateBrandingDropPublishResponseDataConfigFulfilmentFromJSON, CreateBrandingDropPublishResponseDataConfigFulfilmentToJSON } from './CreateBrandingDropPublishResponseDataConfigFulfilment.ts';
import { CreateBrandingDropPublishResponseDataConfigLimits, CreateBrandingDropPublishResponseDataConfigLimitsFromJSON, CreateBrandingDropPublishResponseDataConfigLimitsToJSON } from './CreateBrandingDropPublishResponseDataConfigLimits.ts';
import { CreateBrandingDropPublishResponseDataConfigPromotion, CreateBrandingDropPublishResponseDataConfigPromotionFromJSON, CreateBrandingDropPublishResponseDataConfigPromotionToJSON } from './CreateBrandingDropPublishResponseDataConfigPromotion.ts';
import { CreateBrandingDropPublishResponseDataConfigWhat, CreateBrandingDropPublishResponseDataConfigWhatFromJSON, CreateBrandingDropPublishResponseDataConfigWhatToJSON } from './CreateBrandingDropPublishResponseDataConfigWhat.ts';
import { CreateBrandingDropPublishResponseDataConfigWorld, CreateBrandingDropPublishResponseDataConfigWorldFromJSON, CreateBrandingDropPublishResponseDataConfigWorldToJSON } from './CreateBrandingDropPublishResponseDataConfigWorld.ts';
import { ListBrandingDropsItemConfigAfter, ListBrandingDropsItemConfigAfterFromJSON, ListBrandingDropsItemConfigAfterToJSON } from './ListBrandingDropsItemConfigAfter.ts';
import { ListBrandingDropsItemConfigPricing, ListBrandingDropsItemConfigPricingFromJSON, ListBrandingDropsItemConfigPricingToJSON } from './ListBrandingDropsItemConfigPricing.ts';
import { ListBrandingDropsItemConfigRelease, ListBrandingDropsItemConfigReleaseFromJSON, ListBrandingDropsItemConfigReleaseToJSON } from './ListBrandingDropsItemConfigRelease.ts';
import { ListBrandingDropsItemConfigSchedule, ListBrandingDropsItemConfigScheduleFromJSON, ListBrandingDropsItemConfigScheduleToJSON } from './ListBrandingDropsItemConfigSchedule.ts';
import { ListBrandingDropsItemConfigWhere, ListBrandingDropsItemConfigWhereFromJSON, ListBrandingDropsItemConfigWhereToJSON } from './ListBrandingDropsItemConfigWhere.ts';
export interface CreateBrandingDropPublishResponseDataConfig {
	what: CreateBrandingDropPublishResponseDataConfigWhat;
	where: ListBrandingDropsItemConfigWhere;
	format: CreateBrandingDropPublishResponseDataConfigFormat;
	access: CreateBrandingDropPublishResponseDataConfigAccess;
	limits: CreateBrandingDropPublishResponseDataConfigLimits;
	pricing: ListBrandingDropsItemConfigPricing;
	schedule: ListBrandingDropsItemConfigSchedule;
	promotion: CreateBrandingDropPublishResponseDataConfigPromotion;
	fulfilment: CreateBrandingDropPublishResponseDataConfigFulfilment;
	after: ListBrandingDropsItemConfigAfter;
	release: ListBrandingDropsItemConfigRelease;
	world?: CreateBrandingDropPublishResponseDataConfigWorld | null;
}
export function CreateBrandingDropPublishResponseDataConfigFromJSON(json: any): CreateBrandingDropPublishResponseDataConfig {
	return CreateBrandingDropPublishResponseDataConfigFromJSONTyped(json, false);
}
export function CreateBrandingDropPublishResponseDataConfigFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropPublishResponseDataConfig {
	if (json == null) return json;
	return {
		'what': CreateBrandingDropPublishResponseDataConfigWhatFromJSON(json['what']),
		'where': ListBrandingDropsItemConfigWhereFromJSON(json['where']),
		'format': CreateBrandingDropPublishResponseDataConfigFormatFromJSON(json['format']),
		'access': CreateBrandingDropPublishResponseDataConfigAccessFromJSON(json['access']),
		'limits': CreateBrandingDropPublishResponseDataConfigLimitsFromJSON(json['limits']),
		'pricing': ListBrandingDropsItemConfigPricingFromJSON(json['pricing']),
		'schedule': ListBrandingDropsItemConfigScheduleFromJSON(json['schedule']),
		'promotion': CreateBrandingDropPublishResponseDataConfigPromotionFromJSON(json['promotion']),
		'fulfilment': CreateBrandingDropPublishResponseDataConfigFulfilmentFromJSON(json['fulfilment']),
		'after': ListBrandingDropsItemConfigAfterFromJSON(json['after']),
		'release': ListBrandingDropsItemConfigReleaseFromJSON(json['release']),
		'world': !exists(json, 'world') ? undefined : CreateBrandingDropPublishResponseDataConfigWorldFromJSON(json['world']),
	};
}
export function CreateBrandingDropPublishResponseDataConfigToJSON(value?: CreateBrandingDropPublishResponseDataConfig | null): any {
	if (value == null) return value;
	return {
		'what': CreateBrandingDropPublishResponseDataConfigWhatToJSON(value.what),
		'where': ListBrandingDropsItemConfigWhereToJSON(value.where),
		'format': CreateBrandingDropPublishResponseDataConfigFormatToJSON(value.format),
		'access': CreateBrandingDropPublishResponseDataConfigAccessToJSON(value.access),
		'limits': CreateBrandingDropPublishResponseDataConfigLimitsToJSON(value.limits),
		'pricing': ListBrandingDropsItemConfigPricingToJSON(value.pricing),
		'schedule': ListBrandingDropsItemConfigScheduleToJSON(value.schedule),
		'promotion': CreateBrandingDropPublishResponseDataConfigPromotionToJSON(value.promotion),
		'fulfilment': CreateBrandingDropPublishResponseDataConfigFulfilmentToJSON(value.fulfilment),
		'after': ListBrandingDropsItemConfigAfterToJSON(value.after),
		'release': ListBrandingDropsItemConfigReleaseToJSON(value.release),
		'world': CreateBrandingDropPublishResponseDataConfigWorldToJSON(value.world),
	};
}
